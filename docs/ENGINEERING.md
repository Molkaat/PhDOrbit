# PhDOrbit engineering case study

This document explains the engineering behind PhDOrbit: the problem, the
requirements, the decisions and their trade-offs, what went wrong along the way,
and what is still limited. The system layout is described in
[ARCHITECTURE.md](ARCHITECTURE.md). The collection and extraction code is kept in
a private repository, so this page describes design and behaviour, not
implementation.

Figures are as of 2026-12-19 and are marked as such. The live counts are always
on the [website](https://molkaat.github.io/PhDOrbit/).

## Problem

Funded PhD and research positions are published on thousands of separate
institutional pages. Each page has its own layout, its own wording for salary and
deadlines, and its own rules about who may apply. Aggregators exist, but many mix
funded and unfunded posts, rely on whatever the advertiser typed, and do not say
when a fact was last checked. For an applicant, a wrong deadline or a position
that turns out to be unfunded costs real time.

The engineering problem is therefore not "scrape pages". It is: **collect
heterogeneous, untrusted, changing public data, and publish only the facts that
can be defended, without a person reviewing each record every day.**

## Requirements

### Functional

- Discover vacancies from official sources and extract title, institution,
  country, funding, deadline, eligibility and the official application link.
- Publish only positions with confirmed funding and a live deadline.
- Keep records current: refresh checks, close vacancies that disappear, archive
  expired ones.
- Publish the same data as Markdown listings and as a searchable website with
  filters, sorting and saved opportunities.
- Accept corrections and suggestions from the public without publishing them
  automatically.

### Non-functional

- **Correctness over coverage.** A missing listing is better than a wrong one.
- **Unattended.** The daily run must be safe to leave alone.
- **Polite.** Follow robots.txt and crawl delays, identify the client, avoid load.
- **Safe to publish.** The public repository must never receive private files.
- **Cheap and portable.** No servers, no paid services, no database to operate.
- **Auditable.** Every published fact points to the official page that states it,
  and every change is a Git commit.

## Technology stack and why

| Choice | Why it was chosen |
| --- | --- |
| Python 3.11 | Strong parsing and HTTP ecosystem, readable enough to maintain alone, runs unchanged locally and in CI. |
| Pydantic schema | The schema is the contract between extraction and publication. Strict types, controlled vocabularies and `extra = forbid` turn malformed data into an error at the boundary instead of a bug on the website. |
| requests, requests-cache, urllib3 retries | A persistent HTTP cache cuts repeat requests during development and retries. Retries with backoff and `Retry-After` handling cover transient server errors without hammering sources. |
| BeautifulSoup and structured-data parsing | Used where a source offers no machine-readable format. Structured data (JSON-LD, documented feeds) is preferred where it exists. |
| YAML source configuration | Which sources are enabled, how fast to crawl them and which hosts are allowed is data, not code. Disabling a source is a one-line change. |
| JSON files in Git | Records are small, diffable and reviewable. Git gives history, rollback and an audit trail for free. See the trade-offs below. |
| pytest, offline fixtures | Tests run in about a second, need no network and cannot be broken by a source being down. |
| GitHub Actions | Scheduling, secrets and logs with no infrastructure to run. |
| Static site on GitHub Pages | No backend to secure or pay for, no tracking, fast, and easy to reason about. |
| Vanilla JavaScript and a strict content security policy | No framework or build step means a small attack surface and nothing to keep patched. |

## Architectural decisions and trade-offs

**Deterministic extraction instead of a statistical or generative model.**
Funding and deadline facts decide whether a person applies. Rule-based extraction
is predictable, testable and can only report what the page says. The cost is
effort per source and brittleness when a page changes. The design accepts that
cost, because a failed extraction is safe (the record is held) while a confident
wrong value is not.

**Unknown is a valid value.** International eligibility, salary period and
currency are often not stated. The pipeline records `unknown` and the interface
says so. It never infers a missing funding amount, currency, period, deadline or
eligibility.

**Fail closed.** Publication requires every rule to pass. The public export
requires every file to be on an allowlist. A source scan that used stale cached
data is not trusted. In each case the safe outcome is "do nothing", and the
previous valid data stays in place.

**Allowlist, not denylist.** The website JSON is built from an explicit list of
public fields, and the exporter copies an explicit list of files. A new private
field or file is private by default and has to be deliberately made public.

**One selection feeds every output.** The README, regional pages and website JSON
are generated from a single "publication-ready" selection, so the website and the
Markdown cannot show different sets of listings.

**Private source of truth, public snapshot.** Keeping the engine and working data
private, and exporting a snapshot, lets the public repository stay clean and
lets the exporter be a single choke point that can be tested thoroughly.

**Duplicates are flagged, not merged.** Merging two records wrongly would hide a
real vacancy. A possible duplicate holds publication until it is resolved.

**Git as the data store.** This gives history and zero operations, and suits
tens to low thousands of records. It does not give queries, concurrent writers
or efficient large updates, and every change rewrites a whole file. This is
acceptable at the current size and is listed under future work.

## Challenges and how they were handled

### Heterogeneous vacancy pages

Each source formats vacancies differently: labelled sections in one, structured
`JobPosting` data in another, a documented JSON feed in a third. A shared adapter
contract (discover, extract, check scope) keeps source differences inside the
adapter, while networking, politeness and caching are written once. Saved real
pages from the HTML sources are used as test fixtures.

### Missing or ambiguous funding information

Salary appears in many wordings and sometimes only as "paid position" with no
number. The schema separates the funding status from the amount, period,
currency and gross or net basis. Several observed salary phrasings have their own
tests. A record can be published as confirmed paid without a number, but it
cannot be published without evidence of funding, and an amount is shown only when
the page states it.

### Stale cached data

A cache that quietly serves old pages can make a closed vacancy look open. Cache
lifetimes are bounded, and when revalidation fails and an expired copy is
served, that is recorded as a stale-cache scan. A stale scan does not refresh
records and does not close them, and publication from that source is blocked
until a clean scan. A stale robots.txt is refused rather than trusted.

### External source failures

Sources go down, rate-limit and change. Each source runs on its own and failures
are recorded in a per-source status file. The core rule, covered by tests, is
that **a failed request is never evidence that a position closed**. Records are
closed only when a successful, fresh listing no longer contains them.

### Duplicate opportunities

The same vacancy can appear under different URLs or tracking parameters. Matching
uses the source's own identifier, a canonical URL with tracking parameters
removed, and normalized title, institution and country. Exact matches and
possible matches are both reported, and both block automatic publication.

### Source access and crawling restrictions

Not every useful source permits automated collection. The pipeline reads only
public pages, checks robots.txt before every request, honours the longer of the
configured delay and the site's crawl delay, never submits forms or touches
application endpoints, and records application links without requesting them. A
source whose policy forbids collection is kept disabled and documented, and its
records cannot be published automatically.

### Safe public repository synchronization

Publishing from a private repository to a public one is where a leak would
happen. The exporter works on an independent public checkout and copies only
named files. It validates the website data against the public field list,
rejects unexpected files in the destination instead of deleting them, rejects
symlinks and reparse points, refuses paths outside the checkout, writes through a
temporary file, and never touches Git metadata. The credential used to push is
scoped to the public repository only and is supplied through Git's credential
mechanism, never in a URL or a file.

### Freshness without daily human review

Freshness is a rule, not a habit. A record is publishable only with a successful
vacancy-page check in the last 14 days, and the website hides records whose
deadline has passed and shows a notice if the whole dataset is older than 14
days. The daily workflow refreshes checks automatically. Records that can no
longer be confirmed leave the listings instead of lingering.

## Data quality and reliability

- Strict schema validation on every record, every run.
- A written publication policy implemented as code and covered by tests.
- Evidence links for funding and deadline facts.
- Automatic validation is labelled as such. The site and the README state that it
  is not individual human review, and no listing is described as personally
  verified unless it was.
- Conservative scope and duplicate rules. The pipeline accepts lower recall to
  keep precision high.
- Generated outputs are checked by tests against the canonical records.

## Security and least privilege

- **Untrusted input.** Vacancy text and URLs are treated as hostile. The website
  inserts text, never HTML, validates that links are HTTPS, and blocks
  `javascript:` and credentialed URLs. Links that open a new tab use
  `rel="noopener noreferrer"`.
- **Content security policy.** The site may load only its own scripts, styles,
  images and data. It has no inline scripts or handlers.
- **Separated credentials.** The workflow's default token can write only to its
  own repository. A second credential, limited to the public repository, is used
  only for the export push. It is not persisted in the checkout and is not placed
  in command lines or URLs.
- **No source accounts.** The pipeline holds no accounts or long-lived tokens at
  any source and reads public pages and documented public feeds only.
- **Minimal public surface.** The public repository contains no collection code,
  source configuration, working data, cache or test fixtures. The public JSON
  excludes evidence objects, reviewer information and internal identifiers.
- **Export protections.** Allowlist, destination inventory check, symlink and
  path-traversal rejection, no deletion. Each is covered by regression tests.

## Automated testing

The suite is offline and deterministic. As of 2026-12-19 it has **125 tests in
six modules** and runs in about one second. It covers:

- the canonical schema and the publication policy (funding, deadline, freshness,
  scope, eligibility, HTTPS links),
- source adapters against saved real pages, including salary wording variants,
  pagination and scope decisions,
- duplicate matching,
- failure behaviour: a failed request or stale cache must not close or remove
  published records,
- generated Markdown and website data, including the public field allowlist,
  unsafe URL rejection and text cleaning,
- the public exporter: normal export, unexpected files and directories,
  symlinks at several levels, path-escape attempts and the exact set of exported
  website files.

There are no live-network tests, by design. The trade-off is that a source
changing its layout is not detected by the suite. It shows up as failed
extraction on the next run. The website's browser behaviour was verified by hand
and is not covered by automated front-end tests.

## CI/CD and deployment

One scheduled workflow runs daily and can also be started manually:

```
discover -> extract -> publish eligible -> duplicate check -> archive expired
   -> generate Markdown -> generate website data -> validate -> test
   -> commit data -> export public snapshot -> push to public repository
```

- Each step records its own outcome, so one failure does not hide the others.
- Committing data and exporting require the publication, duplicate, archive,
  generation, validation and test steps to succeed. Failed runs publish nothing.
- Runs are serialized so two executions cannot publish at once.
- The public repository's push triggers GitHub Pages, which serves the static
  site. There is no separate deploy system.

A full hosted run completed in about 1 minute 22 seconds (one observed manual run
on 2026-12-19).

## Measurable results

As of 2026-12-19:

| Measure | Value |
| --- | --- |
| Published listings | 34 (12 PhD, 22 postdoctoral) |
| Countries | 2 |
| Enabled sources | 3, of which 2 currently contribute published listings |
| Candidates processed so far | 86 staged, 13 archived as closed or expired |
| Offline tests | 125 |
| Freshness rule | Every published listing checked within 14 days |
| Operating cost | No servers, database or paid services |

These numbers describe a small system. They are given to show it works end to
end, not to suggest scale.

## Limitations and future work

**Current limitations**

- Coverage is small. Two sources contribute listings and there are no
  Master's scholarship listings yet.
- Extraction is rule-based and source-specific. A layout change breaks that
  source until its adapter is updated. The failure is safe, but nothing alerts
  the maintainer beyond a failed workflow step.
- The tests use saved pages, so they cannot detect drift in live pages.
- Automatic validation is not human review. Eligibility is frequently
  `unknown` because pages do not state it.
- The policy favours precision, so some real positions are excluded.
- JSON files in Git and sequential crawling will not scale to large volumes.
- There are no automated front-end tests.
- It is a single-maintainer project.

**Possible next steps**

- Add sources that expose documented feeds or applicant-tracking-system pages,
  which are more stable than HTML scraping.
- Add a curated list of official Master's scholarship programme pages that are
  re-checked daily.
- Add per-source health reporting and alerts, and a scheduled canary check
  against live pages.
- Move to SQLite or a hosted database if record volume or concurrency grows.
- Add automated browser tests for search, filters and saved opportunities.
- Offer alerts by email or feed.

## Related documents

- [Architecture](ARCHITECTURE.md)
- [Public data policy](DATA_POLICY.md)
- [Website engineering page](https://molkaat.github.io/PhDOrbit/engineering.html)
- [Contributing](../CONTRIBUTING.md)
