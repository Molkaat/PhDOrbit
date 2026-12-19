(function () {
  'use strict';

  var DATA_URL = 'opportunities.json';
  var STORAGE_KEY = 'phdorbit.saved.v1';
  var PAGE_SIZE = 30;
  var NEW_DAYS = 7;
  var CLOSING_DAYS = 7;
  var COLLAPSED_OPTIONS = 8;

  var TYPE_ORDER = ['phd', 'masters_scholarship', 'postdoc', 'research_position'];
  var TYPE_LABELS = {
    phd: 'PhD',
    masters_scholarship: 'Master\u2019s scholarship',
    postdoc: 'Postdoc',
    research_position: 'Research position'
  };
  var SOURCE_NAMES = { inria: 'Inria', academictransfer: 'AcademicTransfer', nav: 'NAV' };
  var ELIGIBILITY_ORDER = ['eligible', 'conditional', 'unknown'];
  var ELIGIBILITY_LABELS = { eligible: 'Eligible', conditional: 'Conditional', unknown: 'Not specified' };
  var FUNDING_STATUS = {
    fully_funded: 'Fully funded',
    partially_funded: 'Partially funded',
    paid_position: 'Paid position'
  };
  var PERIODS = { monthly: 'per month', yearly: 'per year', weekly: 'per week', hourly: 'per hour', total: 'in total' };
  var SORTS = ['recent', 'deadline', 'institution', 'relevance'];

  var ICONS = {
    bookmark: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M7 4h10a1 1 0 0 1 1 1v15l-6-4-6 4V5a1 1 0 0 1 1-1z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  var state = defaultState();
  var data = [];
  var meta = {};
  var saved = loadSaved();
  var visibleLimit = PAGE_SIZE;
  var currentRows = [];
  var searchTimer = null;
  var regionNames = null;
  try { regionNames = new Intl.DisplayNames(['en'], { type: 'region' }); } catch (e) { regionNames = null; }

  function $(id) { return document.getElementById(id); }

  function defaultState() {
    return {
      q: '', types: new Set(), countries: new Set(), fields: new Set(), institutions: new Set(),
      elig: new Set(), deadline: 'any', isNew: false, closing: false,
      sort: 'recent', sortChosen: false, view: 'all'
    };
  }

  /* ---------- helpers ---------- */

  function el(tag, props, children) {
    var node = document.createElement(tag);
    if (props) {
      Object.keys(props).forEach(function (key) {
        if (key === 'class') node.className = props[key];
        else if (key === 'text') node.textContent = props[key];
        else node.setAttribute(key, props[key]);
      });
    }
    (children || []).forEach(function (child) {
      if (child == null) return;
      node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
    });
    return node;
  }

  function icon(name) {
    var holder = document.createElement('span');
    holder.innerHTML = ICONS[name]; // constant, trusted markup only
    return holder.firstChild;
  }

  function fold(value) {
    return String(value == null ? '' : value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  }

  function parseDay(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : null;
  }

  function startOfToday() {
    var now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }

  function dayDiff(from, to) { return Math.round((to - from) / 86400000); }

  function formatDay(date) {
    try {
      return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).format(date);
    } catch (e) { return date.toDateString(); }
  }

  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : many); }

  function safeHttpsUrl(value) {
    try {
      var url = new URL(String(value));
      if (url.protocol !== 'https:' || !url.hostname || url.username || url.password) return null;
      return url.href;
    } catch (e) { return null; }
  }

  function externalLink(href, className, label) {
    var link = el('a', { href: href, target: '_blank', rel: 'noopener noreferrer' });
    if (className) link.className = className;
    link.appendChild(document.createTextNode(label));
    link.appendChild(el('span', { class: 'visually-hidden', text: ' (opens in a new tab)' }));
    return link;
  }

  function sourceName(name) { return SOURCE_NAMES[name] || String(name || 'Official source'); }

  /* ---------- saved opportunities ---------- */

  function loadSaved() {
    try {
      var parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
      return new Set(Array.isArray(parsed) ? parsed.filter(function (id) { return typeof id === 'string'; }) : []);
    } catch (e) { return new Set(); }
  }

  function persistSaved() {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(saved))); } catch (e) { /* storage unavailable */ }
  }

  function updateSavedCount() {
    var activeSaved = data.filter(function (rec) { return saved.has(rec.id); }).length;
    $('saved-count').textContent = String(activeSaved);
  }

  /* ---------- data ---------- */

  function prepare(raw) {
    if (!raw || raw.schema_version !== 1 || !Array.isArray(raw.opportunities)) {
      throw new Error('The data file has an unsupported format.');
    }
    var today = startOfToday();
    var records = [];
    raw.opportunities.forEach(function (r) {
      if (!r || typeof r.id !== 'string' || typeof r.title !== 'string') return;
      var rolling = r.deadline_type === 'rolling';
      var deadline = r.deadline_type === 'fixed' ? parseDay(r.application_deadline) : null;
      if (r.deadline_type === 'fixed' && !deadline) return;
      if (deadline && deadline < today) return; // closed since the last data refresh
      var country = countryName(r.country_code, r.country);
      var areas = Array.isArray(r.research_areas) ? r.research_areas.filter(function (a) { return typeof a === 'string'; }) : [];
      var restrictions = Array.isArray(r.eligibility_restrictions) ? r.eligibility_restrictions.filter(function (a) { return typeof a === 'string'; }) : [];
      var discovered = parseDay(r.date_first_discovered);
      var checked = parseDay(r.date_last_checked);
      var rec = {
        raw: r, id: r.id, title: r.title, institution: r.institution || '', country: country,
        countryCode: r.country_code || '', areas: areas, type: r.type, deadline: deadline, rolling: rolling,
        discovered: discovered, checked: checked, restrictions: restrictions,
        eligibility: ELIGIBILITY_LABELS[r.international_eligibility] ? r.international_eligibility : 'unknown',
        applyUrl: safeHttpsUrl(r.application_url), sourceUrl: safeHttpsUrl(r.official_source_url),
        isNew: !!discovered && dayDiff(discovered, today) <= NEW_DAYS,
        closingSoon: !!deadline && dayDiff(today, deadline) >= 0 && dayDiff(today, deadline) <= CLOSING_DAYS,
        score: 0
      };
      rec.fields = {
        title: fold(rec.title), institution: fold(rec.institution), areas: fold(rec.areas.join(' ')),
        country: fold(rec.country + ' ' + rec.countryCode),
        other: fold((TYPE_LABELS[rec.type] || rec.type) + ' ' + sourceName(r.source_name) + ' ' + fundingSummary(r.funding || {}).main)
      };
      records.push(rec);
    });
    return records;
  }

  function countryName(code, fallback) {
    if (code && regionNames) {
      try { var name = regionNames.of(code); if (name && name !== code) return name; } catch (e) { /* fall through */ }
    }
    return fallback || code || 'Unknown';
  }

  /* ---------- funding ---------- */

  function formatAmount(value, currency) {
    var digits = Number.isInteger(value) ? 0 : 2;
    if (currency) {
      try {
        return new Intl.NumberFormat('en', { style: 'currency', currency: currency, maximumFractionDigits: digits, minimumFractionDigits: digits }).format(value);
      } catch (e) { /* use plain number */ }
    }
    var plain = new Intl.NumberFormat('en', { maximumFractionDigits: digits }).format(value);
    return currency ? plain + ' ' + currency : plain;
  }

  function fundingSummary(f) {
    var status = FUNDING_STATUS[f.status] || 'Funding not specified';
    if (f.salary_min == null) {
      return { main: status, note: f.status === 'paid_position' ? 'amount not stated' : '' };
    }
    var amount = formatAmount(f.salary_min, f.currency);
    if (f.salary_max != null && f.salary_max !== f.salary_min) {
      amount = formatAmount(f.salary_min, f.currency) + '\u2013' + formatAmount(f.salary_max, f.currency);
    }
    var notes = [];
    var period = PERIODS[f.payment_period];
    if (period) amount += ' ' + period;
    else notes.push('period not stated');
    if (f.gross_net === 'gross' || f.gross_net === 'net') notes.push(f.gross_net);
    if (!f.currency) notes.push('currency not stated');
    return { main: amount, note: notes.join(', ') };
  }

  /* ---------- search, filter, sort ---------- */

  function scoreRecord(tokens, rec) {
    if (!tokens.length) return 1;
    var total = 0;
    for (var i = 0; i < tokens.length; i += 1) {
      var token = tokens[i];
      var found = 0;
      if (rec.fields.title.indexOf(token) !== -1) found += 5;
      if (rec.fields.areas.indexOf(token) !== -1) found += 3;
      if (rec.fields.institution.indexOf(token) !== -1) found += 3;
      if (rec.fields.country.indexOf(token) !== -1) found += 2;
      if (rec.fields.other.indexOf(token) !== -1) found += 1;
      if (!found) return 0;
      total += found;
    }
    return total;
  }

  function matches(rec, tokens) {
    if (state.view === 'saved' && !saved.has(rec.id)) return false;
    if (state.types.size && !state.types.has(rec.type)) return false;
    if (state.countries.size && !state.countries.has(rec.countryCode)) return false;
    if (state.institutions.size && !state.institutions.has(rec.institution)) return false;
    if (state.fields.size && !rec.areas.some(function (area) { return state.fields.has(area); })) return false;
    if (state.deadline === 'fixed' && !rec.deadline) return false;
    if (state.deadline === 'rolling' && !rec.rolling) return false;
    if (state.isNew && !rec.isNew) return false;
    if (state.closing && !rec.closingSoon) return false;
    if (state.elig.size && !state.elig.has(rec.eligibility)) return false;
    rec.score = scoreRecord(tokens, rec);
    return rec.score > 0;
  }

  function compareRecent(a, b) {
    var ad = a.discovered ? a.discovered.getTime() : -Infinity;
    var bd = b.discovered ? b.discovered.getTime() : -Infinity;
    if (ad !== bd) return bd - ad;
    return compareDeadline(a, b);
  }

  function compareDeadline(a, b) {
    var ad = a.deadline ? a.deadline.getTime() : Infinity;
    var bd = b.deadline ? b.deadline.getTime() : Infinity;
    if (ad !== bd) return ad < bd ? -1 : 1;
    return a.title.localeCompare(b.title);
  }

  function sortRows(rows) {
    var sort = state.sort;
    if (sort === 'relevance' && !state.q.trim()) sort = 'recent';
    rows.sort(function (a, b) {
      if (sort === 'deadline') return compareDeadline(a, b);
      if (sort === 'institution') return a.institution.localeCompare(b.institution) || a.title.localeCompare(b.title);
      if (sort === 'relevance' && a.score !== b.score) return b.score - a.score;
      return compareRecent(a, b);
    });
    return rows;
  }

  function computeRows() {
    var tokens = fold(state.q).split(/\s+/).filter(Boolean);
    return sortRows(data.filter(function (rec) { return matches(rec, tokens); }));
  }

  /* ---------- URL state ---------- */

  function readUrl() {
    var p = new URLSearchParams(window.location.search);
    var next = defaultState();
    next.q = (p.get('q') || '').slice(0, 200);
    p.getAll('type').forEach(function (v) { next.types.add(v); });
    p.getAll('country').forEach(function (v) { next.countries.add(v); });
    p.getAll('field').forEach(function (v) { next.fields.add(v); });
    p.getAll('inst').forEach(function (v) { next.institutions.add(v); });
    p.getAll('elig').forEach(function (v) { next.elig.add(v); });
    if (p.get('deadline') === 'fixed' || p.get('deadline') === 'rolling') next.deadline = p.get('deadline');
    next.isNew = p.get('new') === '1';
    next.closing = p.get('closing') === '1';
    if (SORTS.indexOf(p.get('sort')) !== -1) { next.sort = p.get('sort'); next.sortChosen = true; }
    else if (next.q) next.sort = 'relevance';
    if (p.get('view') === 'saved') next.view = 'saved';
    state = next;
  }

  function writeUrl() {
    var p = new URLSearchParams();
    if (state.q) p.set('q', state.q);
    state.types.forEach(function (v) { p.append('type', v); });
    state.countries.forEach(function (v) { p.append('country', v); });
    state.fields.forEach(function (v) { p.append('field', v); });
    state.institutions.forEach(function (v) { p.append('inst', v); });
    state.elig.forEach(function (v) { p.append('elig', v); });
    if (state.deadline !== 'any') p.set('deadline', state.deadline);
    if (state.isNew) p.set('new', '1');
    if (state.closing) p.set('closing', '1');
    if (state.sortChosen || (state.q && state.sort !== 'relevance')) p.set('sort', state.sort);
    if (state.view === 'saved') p.set('view', 'saved');
    var query = p.toString();
    var url = window.location.pathname + (query ? '?' + query : '') + window.location.hash;
    try { window.history.replaceState(null, '', url); } catch (e) { /* ignore */ }
  }

  function pruneState() {
    function keep(set, allowed) { Array.from(set).forEach(function (v) { if (!allowed.has(v)) set.delete(v); }); }
    keep(state.types, new Set(data.map(function (r) { return r.type; })));
    keep(state.countries, new Set(data.map(function (r) { return r.countryCode; })));
    keep(state.institutions, new Set(data.map(function (r) { return r.institution; })));
    keep(state.fields, new Set([].concat.apply([], data.map(function (r) { return r.areas; }))));
    keep(state.elig, new Set(ELIGIBILITY_ORDER));
  }

  /* ---------- filters UI ---------- */

  function countBy(selector) {
    var counts = new Map();
    data.forEach(function (rec) {
      [].concat(selector(rec)).forEach(function (value) {
        if (value === '' || value == null) return;
        counts.set(value, (counts.get(value) || 0) + 1);
      });
    });
    return counts;
  }

  function sortedOptions(counts, labelOf) {
    return Array.from(counts.entries())
      .map(function (entry) { return { value: entry[0], label: labelOf(entry[0]), count: entry[1] }; })
      .sort(function (a, b) { return b.count - a.count || a.label.localeCompare(b.label); });
  }

  function optionRow(inputType, name, value, label, count, checked) {
    var disabled = count === 0;
    var input = el('input', { type: inputType, name: name, value: value });
    if (checked) input.checked = true;
    if (disabled) input.disabled = true;
    var row = el('label', { class: 'option' + (disabled ? ' is-disabled' : '') }, [
      input,
      el('span', { class: 'opt-label', text: label }),
      el('span', { class: 'opt-count', text: String(count) })
    ]);
    return row;
  }

  function checkboxGroup(legend, name, options, selected, collapse) {
    var group = el('fieldset', { class: 'filter-group' }, [el('legend', { text: legend })]);
    var shown = collapse ? options.slice(0, COLLAPSED_OPTIONS) : options;
    var hidden = collapse ? options.slice(COLLAPSED_OPTIONS) : [];
    shown.forEach(function (o) { group.appendChild(optionRow('checkbox', name, o.value, o.label, o.count, selected.has(o.value))); });
    if (hidden.length) {
      var rest = el('div', { id: 'more-' + name });
      var anySelected = hidden.some(function (o) { return selected.has(o.value); });
      hidden.forEach(function (o) { rest.appendChild(optionRow('checkbox', name, o.value, o.label, o.count, selected.has(o.value))); });
      rest.hidden = !anySelected;
      var toggle = el('button', { type: 'button', class: 'link-button more-options', 'aria-expanded': String(anySelected), 'aria-controls': 'more-' + name });
      toggle.textContent = anySelected ? 'Show fewer' : 'Show ' + hidden.length + ' more';
      toggle.addEventListener('click', function () {
        var open = rest.hidden;
        rest.hidden = !open;
        toggle.setAttribute('aria-expanded', String(open));
        toggle.textContent = open ? 'Show fewer' : 'Show ' + hidden.length + ' more';
      });
      group.appendChild(rest);
      group.appendChild(toggle);
    }
    return group;
  }

  function buildFilters() {
    var form = $('filter-form');
    form.textContent = '';

    var typeCounts = countBy(function (r) { return r.type; });
    // Types with no active listings (for example Master's scholarships) stay supported in the data
    // but are hidden here, unless one is currently selected from a shared link.
    var typeOptions = TYPE_ORDER
      .filter(function (t) { return (typeCounts.get(t) || 0) > 0 || state.types.has(t); })
      .map(function (t) { return { value: t, label: TYPE_LABELS[t], count: typeCounts.get(t) || 0 }; });
    if (typeOptions.length) form.appendChild(checkboxGroup('Opportunity type', 'type', typeOptions, state.types, false));

    var countryOptions = sortedOptions(countBy(function (r) { return r.countryCode; }), function (code) {
      var rec = data.find(function (r) { return r.countryCode === code; });
      return rec ? rec.country : code;
    });
    if (countryOptions.length) form.appendChild(checkboxGroup('Country', 'country', countryOptions, state.countries, true));

    var fieldOptions = sortedOptions(countBy(function (r) { return r.areas; }), function (v) { return v; });
    if (fieldOptions.length) form.appendChild(checkboxGroup('Research field', 'field', fieldOptions, state.fields, true));

    var instOptions = sortedOptions(countBy(function (r) { return r.institution; }), function (v) { return v; });
    if (instOptions.length > 1) form.appendChild(checkboxGroup('Institution', 'inst', instOptions, state.institutions, true));

    var fixedCount = data.filter(function (r) { return r.deadline; }).length;
    var rollingCount = data.filter(function (r) { return r.rolling; }).length;
    var deadlineGroup = el('fieldset', { class: 'filter-group' }, [el('legend', { text: 'Deadline' })]);
    deadlineGroup.appendChild(optionRow('radio', 'deadline', 'any', 'Any deadline', data.length, state.deadline === 'any'));
    deadlineGroup.appendChild(optionRow('radio', 'deadline', 'fixed', 'Fixed deadline', fixedCount, state.deadline === 'fixed'));
    deadlineGroup.appendChild(optionRow('radio', 'deadline', 'rolling', 'Rolling applications', rollingCount, state.deadline === 'rolling'));
    form.appendChild(deadlineGroup);

    var timing = el('fieldset', { class: 'filter-group' }, [el('legend', { text: 'Timing' })]);
    timing.appendChild(optionRow('checkbox', 'new', '1', 'Added in the last ' + NEW_DAYS + ' days', data.filter(function (r) { return r.isNew; }).length, state.isNew));
    timing.appendChild(optionRow('checkbox', 'closing', '1', 'Closing within ' + CLOSING_DAYS + ' days', data.filter(function (r) { return r.closingSoon; }).length, state.closing));
    form.appendChild(timing);

    var eligCounts = countBy(function (r) { return r.eligibility; });
    var eligOptions = ELIGIBILITY_ORDER.map(function (v) { return { value: v, label: ELIGIBILITY_LABELS[v], count: eligCounts.get(v) || 0 }; });
    form.appendChild(checkboxGroup('International eligibility', 'elig', eligOptions, state.elig, false));
  }

  function onFilterChange(event) {
    var input = event.target;
    if (!(input instanceof HTMLInputElement)) return;
    var sets = { type: state.types, country: state.countries, field: state.fields, inst: state.institutions, elig: state.elig };
    if (sets[input.name]) {
      if (input.checked) sets[input.name].add(input.value); else sets[input.name].delete(input.value);
    } else if (input.name === 'deadline') {
      state.deadline = input.value;
    } else if (input.name === 'new') {
      state.isNew = input.checked;
    } else if (input.name === 'closing') {
      state.closing = input.checked;
    }
    visibleLimit = PAGE_SIZE;
    render();
  }

  function activeFilterCount() {
    return state.types.size + state.countries.size + state.fields.size + state.institutions.size + state.elig.size +
      (state.deadline !== 'any' ? 1 : 0) + (state.isNew ? 1 : 0) + (state.closing ? 1 : 0);
  }

  function resetFilters() {
    var keepView = state.view;
    state = defaultState();
    state.view = keepView;
    $('q').value = '';
    visibleLimit = PAGE_SIZE;
    buildFilters();
    render();
  }

  /* ---------- cards ---------- */

  function fact(label, valueNodes) {
    return el('div', { class: 'fact' }, [el('dt', { text: label }), el('dd', null, valueNodes)]);
  }

  function deadlineFact(rec) {
    if (rec.rolling) return fact('Deadline', ['Rolling applications']);
    if (!rec.deadline) return fact('Deadline', ['Not specified']);
    var days = dayDiff(startOfToday(), rec.deadline);
    var relative = days === 0 ? 'today' : days === 1 ? 'tomorrow' : 'in ' + days + ' days';
    return fact('Deadline', [formatDay(rec.deadline), ' ', el('small', { text: '(' + relative + ')' })]);
  }

  function addedLabel(rec) {
    if (!rec.discovered) return 'Not recorded';
    var days = dayDiff(rec.discovered, startOfToday());
    if (days <= 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 30) return days + ' days ago';
    return formatDay(rec.discovered);
  }

  function validationText(rec) {
    return rec.raw.verification_status === 'verified'
      ? 'Manually verified.'
      : 'Automatically validated against PhDOrbit\u2019s publication rules. Not individually reviewed by a person.';
  }

  function detailsPanel(rec, panelId) {
    var f = rec.raw.funding || {};
    var summary = fundingSummary(f);
    var panel = el('div', { class: 'details', id: panelId });
    panel.hidden = true;

    if (rec.restrictions.length) {
      panel.appendChild(el('h4', { text: 'Eligibility restrictions noted on the vacancy page' }));
      var list = el('ul');
      rec.restrictions.forEach(function (text) { list.appendChild(el('li', { text: text })); });
      panel.appendChild(list);
    }

    var rows = [['Funding', summary.main + (summary.note ? ' (' + summary.note + ')' : '')]];
    if (f.duration_months) rows.push(['Duration', plural(f.duration_months, 'month', 'months')]);
    if (f.tuition_coverage && f.tuition_coverage !== 'unknown') rows.push(['Tuition', f.tuition_coverage === 'full' ? 'Fully covered' : f.tuition_coverage === 'partial' ? 'Partly covered' : 'Not covered']);
    rows.push(['Source', sourceName(rec.raw.source_name)]);
    rows.push(['Validation', validationText(rec)]);
    var dl = el('dl');
    rows.forEach(function (row) { dl.appendChild(el('dt', { text: row[0] })); dl.appendChild(el('dd', { text: row[1] })); });
    panel.appendChild(dl);

    if (rec.sourceUrl) {
      panel.appendChild(el('p', null, [externalLink(rec.sourceUrl, '', 'Read the official posting')]));
    }
    panel.appendChild(el('p', { class: 'checked', text: 'Details can change or close without notice. Confirm everything on the institution\u2019s website before applying.' }));
    return panel;
  }

  function saveButton(rec) {
    var button = el('button', { type: 'button', class: 'save-btn' });
    button.appendChild(icon('bookmark'));
    function paint() {
      var isSaved = saved.has(rec.id);
      button.setAttribute('aria-pressed', String(isSaved));
      button.setAttribute('aria-label', (isSaved ? 'Remove from saved: ' : 'Save: ') + rec.title);
    }
    paint();
    button.addEventListener('click', function () {
      if (saved.has(rec.id)) saved.delete(rec.id); else saved.add(rec.id);
      persistSaved();
      updateSavedCount();
      if (state.view === 'saved') { render(); $('view-saved').focus(); } else paint();
    });
    return button;
  }

  var cardCounter = 0;

  function buildCard(rec) {
    cardCounter += 1;
    var panelId = 'details-' + cardCounter;
    var summary = fundingSummary(rec.raw.funding || {});

    var actions = el('div', { class: 'card-actions' });
    if (rec.applyUrl) {
      actions.appendChild(externalLink(rec.applyUrl, 'button button-primary', 'Apply'));
    } else {
      actions.appendChild(el('span', { class: 'checked', text: 'No valid application link' }));
    }
    actions.appendChild(saveButton(rec));

    var meta = [rec.institution, rec.country].filter(Boolean).join(' \u00b7 ');
    var top = el('div', { class: 'card-top' }, [
      el('div', null, [el('h3', { text: rec.title }), el('p', { class: 'card-meta', text: meta })]),
      actions
    ]);

    var chips = el('ul', { class: 'chips', 'aria-label': 'Tags' });
    chips.appendChild(el('li', { class: 'chip chip-type', text: TYPE_LABELS[rec.type] || rec.type }));
    rec.areas.slice(0, 3).forEach(function (area) { chips.appendChild(el('li', { class: 'chip', text: area })); });
    if (rec.closingSoon) chips.appendChild(el('li', { class: 'chip chip-warn', text: 'Closing soon' }));

    var fundingValue = [summary.main];
    if (summary.note) fundingValue.push(' ', el('small', { text: '(' + summary.note + ')' }));
    var facts = el('dl', { class: 'facts' }, [
      fact('Funding', fundingValue),
      deadlineFact(rec),
      fact('Added', [addedLabel(rec)])
    ]);

    var eligibility = el('p', { class: 'eligibility' });
    eligibility.appendChild(el('strong', { text: 'International eligibility: ' }));
    if (rec.eligibility === 'unknown') eligibility.appendChild(document.createTextNode('not specified. Check with the institution.'));
    else if (rec.eligibility === 'conditional') eligibility.appendChild(document.createTextNode('conditional, see details.'));
    else eligibility.appendChild(document.createTextNode('eligible.'));
    if (rec.restrictions.length) {
      var extra = rec.restrictions.length > 1 ? ' (+' + (rec.restrictions.length - 1) + ' more in details)' : '';
      eligibility.appendChild(document.createTextNode(' Restriction noted: ' + rec.restrictions[0] + extra));
    }

    var toggle = el('button', { type: 'button', class: 'details-toggle', 'aria-expanded': 'false', 'aria-controls': panelId });
    toggle.appendChild(document.createTextNode('Details'));
    toggle.appendChild(icon('chevron'));
    var panel = detailsPanel(rec, panelId);
    toggle.addEventListener('click', function () {
      var open = panel.hidden;
      panel.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
    });

    var checked = rec.checked ? 'Official page checked ' + formatDay(rec.checked) : 'Check date not recorded';
    var foot = el('div', { class: 'card-foot' }, [toggle, el('span', { class: 'checked', text: checked })]);

    return el('li', { class: 'card' }, [top, chips, facts, eligibility, foot, panel]);
  }

  /* ---------- rendering ---------- */

  function render() {
    currentRows = computeRows();
    var list = $('results');
    list.textContent = '';
    var shown = currentRows.slice(0, visibleLimit);
    shown.forEach(function (rec) { list.appendChild(buildCard(rec)); });
    list.hidden = shown.length === 0;

    var count = currentRows.length;
    var text = plural(count, 'opportunity', 'opportunities');
    if (state.q.trim()) text += ' for \u201c' + state.q.trim() + '\u201d';
    if (state.view === 'saved') text += ' saved';
    $('result-count').textContent = text;

    var more = $('show-more');
    more.hidden = currentRows.length <= visibleLimit;
    more.textContent = 'Show more results (' + Math.max(0, currentRows.length - visibleLimit) + ' remaining)';

    renderEmpty(count);
    renderControls();
    writeUrl();
  }

  function renderEmpty(count) {
    var empty = $('empty');
    if (count > 0) { empty.hidden = true; return; }
    var title = $('empty-title');
    var text = $('empty-text');
    var resetButton = $('empty-reset');
    if (state.view === 'saved' && !saved.size) {
      title.textContent = 'No saved opportunities yet';
      text.textContent = 'Use the bookmark button on a listing to keep it here. Saved opportunities stay in this browser only.';
      resetButton.hidden = true;
    } else if (state.view === 'saved' && !activeFilterCount() && !state.q.trim()) {
      title.textContent = 'Your saved opportunities are no longer listed';
      text.textContent = 'They may have closed or been removed since you saved them. Check the institution\u2019s website if you still need them.';
      resetButton.hidden = true;
    } else if (!data.length) {
      title.textContent = 'No active opportunities right now';
      text.textContent = 'The dataset currently has no open listings. It is checked again every day.';
      resetButton.hidden = true;
    } else {
      title.textContent = 'No opportunities match your search';
      text.textContent = 'Try fewer filters or a broader keyword.';
      resetButton.hidden = false;
    }
    empty.hidden = false;
  }

  function renderControls() {
    var hasQuery = !!state.q.trim();
    var sort = $('sort');
    sort.querySelector('option[value="relevance"]').disabled = !hasQuery;
    sort.value = (state.sort === 'relevance' && !hasQuery) ? 'recent' : state.sort;

    $('view-all').setAttribute('aria-pressed', String(state.view === 'all'));
    $('view-saved').setAttribute('aria-pressed', String(state.view === 'saved'));

    var active = activeFilterCount();
    $('filters-toggle-label').textContent = active ? 'Filters (' + active + ')' : 'Filters';
    $('reset-filters').hidden = !(active || hasQuery);
  }

  function renderStats() {
    var today = startOfToday();
    var byType = {};
    data.forEach(function (r) { byType[r.type] = (byType[r.type] || 0) + 1; });
    var countries = new Set(data.map(function (r) { return r.countryCode; }));
    var last = parseDay(meta.last_successful_check);
    var items = [
      ['Active opportunities', String(data.length)],
      ['PhD positions', String(byType.phd || 0)],
      ['Postdoctoral positions', String(byType.postdoc || 0)]
    ];
    // Other types only appear once they have active listings.
    if (byType.masters_scholarship) items.push(['Master\u2019s scholarships', String(byType.masters_scholarship)]);
    if (byType.research_position) items.push(['Research positions', String(byType.research_position)]);
    items.push(['Countries', String(countries.size)]);
    var stats = $('stats');
    stats.textContent = '';
    items.forEach(function (item) {
      stats.appendChild(el('div', { class: 'stat' }, [el('dt', { text: item[0] }), el('dd', { text: item[1] })]));
    });
    stats.appendChild(el('div', { class: 'stat' }, [
      el('dt', { text: 'Last successful update' }),
      el('dd', { class: 'stat-date', text: last ? formatDay(last) : 'Not recorded' })
    ]));

    var banner = $('data-banner');
    var maxAge = Number(meta.max_check_age_days) || 14;
    if (!last) {
      banner.textContent = 'The date of the last successful source check is missing. Treat all listings as unconfirmed and check the institution\u2019s website.';
      banner.hidden = false;
    } else if (dayDiff(last, today) > maxAge) {
      banner.textContent = 'This data may be out of date. The last successful source check was on ' + formatDay(last) +
        ' (' + plural(dayDiff(last, today), 'day', 'days') + ' ago). Listings may have changed or closed, so check the institution\u2019s website.';
      banner.hidden = false;
    } else {
      banner.hidden = true;
    }
  }

  function renderCoverage() {
    var countryNames = Array.from(new Set(data.map(function (r) { return r.country; }))).sort();
    var sources = Array.from(new Set(data.map(function (r) { return r.raw.source_name; }))).map(sourceName).sort();
    var coverage;
    if (!data.length) {
      coverage = 'No active listings are available right now. Check back soon.';
    } else {
      coverage = 'Current coverage: ' + plural(countryNames.length, 'country', 'countries') + ' (' + countryNames.join(', ') +
        ') from ' + sources.join(' and ') + '. More European sources are being added.';
    }
    $('coverage').textContent = coverage;
    $('about-coverage').textContent = coverage;

    var hosts = Array.from(new Set(data.map(function (r) {
      var url = safeHttpsUrl(r.raw.official_source_url);
      return url ? sourceName(r.raw.source_name) + ' (' + new URL(url).hostname + ')' : null;
    }).filter(Boolean))).sort();
    $('attribution').textContent = hosts.length
      ? 'Listings are summarised from official vacancy pages: ' + hosts.join(', ') + '. Each card links to the official application page.'
      : 'Listings are summarised from official institutional vacancy pages. Each card links to the official application page.';
  }

  /* ---------- loading ---------- */

  function showLoading() {
    $('loading').hidden = false;
    $('load-error').hidden = true;
    $('results').hidden = true;
    $('empty').hidden = true;
    $('show-more').hidden = true;
  }

  function showError(error) {
    $('loading').hidden = true;
    $('results').hidden = true;
    $('empty').hidden = true;
    $('show-more').hidden = true;
    $('result-count').textContent = '';
    $('stats').textContent = '';
    $('coverage').textContent = 'Opportunity data is unavailable right now.';
    var message = 'The data file could not be loaded. Please try again, or browse the list on GitHub.';
    if (window.location.protocol === 'file:') message = 'Browsers block data files when a page is opened directly from disk. Serve the folder over HTTP, or visit the hosted site.';
    else if (error && error.message && /unsupported/.test(error.message)) message = error.message;
    $('load-error-text').textContent = message;
    $('load-error').hidden = false;
  }

  function load() {
    showLoading();
    return window.fetch(DATA_URL, { cache: 'no-cache', credentials: 'omit' })
      .then(function (response) {
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return response.json();
      })
      .then(function (raw) {
        data = prepare(raw);
        meta = raw;
        $('loading').hidden = true;
        $('load-error').hidden = true;
        pruneState();
        $('q').value = state.q;
        $('sort').value = state.sort;
        updateSavedCount();
        renderStats();
        renderCoverage();
        buildFilters();
        render();
      })
      .catch(showError);
  }

  /* ---------- events ---------- */

  function setView(view) {
    state.view = view;
    visibleLimit = PAGE_SIZE;
    render();
  }

  function init() {
    readUrl();

    $('search-form').addEventListener('submit', function (event) {
      event.preventDefault();
      window.clearTimeout(searchTimer);
      applyQuery($('q').value);
    });
    $('q').addEventListener('input', function (event) {
      var value = event.target.value;
      window.clearTimeout(searchTimer);
      searchTimer = window.setTimeout(function () { applyQuery(value); }, 150);
    });
    $('filter-form').addEventListener('change', onFilterChange);
    $('sort').addEventListener('change', function (event) {
      state.sort = event.target.value;
      state.sortChosen = true;
      render();
    });
    $('reset-filters').addEventListener('click', resetFilters);
    $('empty-reset').addEventListener('click', resetFilters);
    $('retry').addEventListener('click', load);
    $('show-more').addEventListener('click', function () { visibleLimit += PAGE_SIZE; render(); });
    $('view-all').addEventListener('click', function () { setView('all'); });
    $('view-saved').addEventListener('click', function () { setView('saved'); });
    $('nav-explore').addEventListener('click', function () { closeMenus(); if (state.view !== 'all') setView('all'); });
    $('nav-saved').addEventListener('click', function () { closeMenus(); if (state.view !== 'saved') setView('saved'); });

    $('nav-toggle').addEventListener('click', function () {
      var open = !$('site-nav').classList.contains('is-open');
      $('site-nav').classList.toggle('is-open', open);
      $('nav-toggle').setAttribute('aria-expanded', String(open));
    });
    $('filters-toggle').addEventListener('click', function () {
      var open = !$('filters').classList.contains('is-open');
      $('filters').classList.toggle('is-open', open);
      $('filters-toggle').setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeMenus();
    });
    document.querySelectorAll('.site-nav a').forEach(function (link) {
      link.addEventListener('click', closeMenus);
    });
    window.addEventListener('popstate', function () {
      readUrl();
      pruneState();
      $('q').value = state.q;
      buildFilters();
      render();
    });

    load();
  }

  function applyQuery(value) {
    var query = String(value || '').slice(0, 200);
    var had = !!state.q.trim();
    state.q = query;
    if (query.trim() && !had && !state.sortChosen) state.sort = 'relevance';
    if (!query.trim() && state.sort === 'relevance') state.sort = 'recent';
    visibleLimit = PAGE_SIZE;
    render();
  }

  function closeMenus() {
    $('site-nav').classList.remove('is-open');
    $('nav-toggle').setAttribute('aria-expanded', 'false');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
