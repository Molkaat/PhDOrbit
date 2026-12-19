# PhDOrbit architecture

PhDOrbit is a small, automated data pipeline with a static front end. It collects
funded research positions from official sources, checks every record against a
written publication policy, and publishes only what passes. This page describes
how the system is organised. The reasoning behind the main decisions is in the
[engineering case study](ENGINEERING.md).

The collection and extraction code, source configuration, working data and tests
live in a private repository. This public repository holds the published output
and documentation only. See the [data policy](DATA_POLICY.md) for what is
published.

## Design objectives

1. **Trustworthy listings.** A listing is published only when funding, deadline,
   freshness, scope and official-link checks pass. Missing facts are shown as
   unknown, never guessed.
2. **Unattended operation.** A daily run keeps data fresh without human review.
   Uncertain records wait in a queue instead of being published.
3. **Respectful collection.** Only public pages are read, robots.txt is followed,
   requests are rate limited, and listing content is summarised, not copied.
4. **Safe publication.** The public repository can only receive an explicit list
   of files. Anything else makes the export stop.
5. **Low operating cost.** No servers, database or paid services. Git, GitHub
   Actions and GitHub Pages carry the whole system.

## System overview

```mermaid
%%{init: {"theme":"base","themeVariables":{"fontFamily":"ui-sans-serif, system-ui, Segoe UI, Arial, sans-serif","fontSize":"16px","primaryColor":"#e7f3f1","primaryBorderColor":"#0f766e","primaryTextColor":"#102a43","lineColor":"#52606d","secondaryColor":"#fff3d1","tertiaryColor":"#ffffff","clusterBkg":"#fbfaf7","clusterBorder":"#9fb3c8"},"flowchart":{"curve":"linear","htmlLabels":true,"wrappingWidth":230,"nodeSpacing":36,"rankSpacing":50}}}%%
flowchart TB
  SRC["<b>Official sources</b><br/>institution vacancy pages and<br/>documented public feeds"]
  CI{{"<b>GitHub Actions</b><br/>daily scheduled workflow<br/>runs, gates, publishes"}}

  subgraph PRIV["PRIVATE: PhDOrbit-Core (source of truth)"]
    direction LR
    ENG["<b>Collection and<br/>validation engine</b><br/>Python"]
    DATA[("<b>Canonical records</b><br/>candidate queue,<br/>source state, archive")]
    GEN["<b>Output generators</b><br/>Markdown and<br/>website JSON"]
    TST["<b>Offline tests</b><br/>gate every run"]
    EXP["<b>Public exporter</b><br/>explicit allowlist,<br/>fails closed"]
    ENG <--> DATA
    DATA --> GEN --> TST --> EXP
  end

  subgraph PUB["PUBLIC: PhDOrbit"]
    direction LR
    MD["<b>README, listings</b><br/>and documentation"]
    SITE["<b>Static site files</b><br/>and public JSON"]
  end

  PAGES["<b>GitHub Pages</b><br/>static hosting, no backend"]
  USERS(["<b>Applicants, contributors,<br/>recruiters</b>"])

  SRC -->|"public pages only,<br/>robots.txt respected"| ENG
  CI -->|"runs pipeline"| ENG
  EXP -->|"scoped credential,<br/>normal commit"| PUB
  SITE --> PAGES --> USERS
  MD --> USERS
  USERS -.->|"issues: corrections<br/>and suggestions"| MD

  classDef private fill:#e7f3f1,stroke:#0f766e,color:#102a43;
  classDef public fill:#ffffff,stroke:#52606d,color:#102a43;
  classDef ext fill:#fff3d1,stroke:#b58900,color:#102a43;
  class ENG,DATA,GEN,TST,EXP private;
  class MD,SITE,PAGES public;
  class SRC,USERS,CI ext;
```

Rendered image for the website: [architecture.svg](https://molkaat.github.io/PhDOrbit/architecture.svg).

## Repository responsibilities

| | PhDOrbit-Core (private) | PhDOrbit (public) |
| --- | --- | --- |
| Role | Source of truth and engine | Published snapshot and community front door |
| Holds | Collection and extraction code, source configuration, canonical records, candidate queue, source state, archive, HTTP cache, tests | README, Markdown listings, website files, public JSON, documentation, issue templates |
| Written by | Maintainer and the scheduled workflow | The export step only |
| Visibility | Private | Public |

The private repository is authoritative. The public repository is never edited by
hand for generated content, because the next daily export would overwrite it.

## Data pipeline

```mermaid
%%{init: {"theme":"base","themeVariables":{"fontFamily":"ui-sans-serif, system-ui, Segoe UI, Arial, sans-serif","fontSize":"16px","primaryColor":"#e7f3f1","primaryBorderColor":"#0f766e","primaryTextColor":"#102a43","lineColor":"#52606d","secondaryColor":"#fff3d1","tertiaryColor":"#ffffff","clusterBkg":"#fbfaf7","clusterBorder":"#9fb3c8"},"flowchart":{"curve":"linear","htmlLabels":true,"wrappingWidth":430,"nodeSpacing":40,"rankSpacing":30}}}%%
flowchart TB
  D["<b>1. Discovery</b><br/>List official vacancy URLs. robots.txt, rate limits, cached requests, bounded retries, approved hosts only"]
  E["<b>2. Extraction</b><br/>A source adapter reads each vacancy page. Explicit facts only, with a link to the evidence"]
  N["<b>3. Normalization</b><br/>Strict canonical schema: typed fields, ISO codes, controlled vocabularies. Unknown stays unknown"]
  V["<b>4. Validation gate</b><br/>Funding and deadline evidence, open status, freshness, research scope, official HTTPS links"]
  U["<b>5. Duplicate detection</b><br/>Source identifier, canonical URL, title + institution + country"]
  M["<b>6. Maintenance</b><br/>Refresh checks, close records missing from a fresh listing, archive passed deadlines"]
  G["<b>7. Generation</b><br/>Markdown pages and website JSON through an explicit public-field allowlist"]
  P["<b>8. Verification and publication</b><br/>Schema and policy validation, offline tests, commit, allowlisted public export"]

  H["<b>Held in the candidate queue</b><br/>blockers recorded, retried on later runs"]
  R["<b>Source failure or stale cache</b><br/>previous valid data kept, no refresh and no closure"]

  D --> E --> N --> V --> U --> M --> G --> P
  V -. "any rule fails, or possible duplicate" .-> H
  R -. "source scan not trusted" .-> M
  D -.-> R

  classDef stage fill:#e7f3f1,stroke:#0f766e,color:#102a43;
  classDef note fill:#fff3d1,stroke:#b58900,color:#102a43;
  class D,E,N,V,U,M,G,P stage;
  class H,R note;
```

Rendered image for the website: [pipeline.svg](https://molkaat.github.io/PhDOrbit/pipeline.svg).

### Stage by stage

1. **Discovery.** For each enabled source, the pipeline reads the official public
   listing pages and records the vacancy URLs it finds. Every request checks
   robots.txt first, waits at least the configured delay (or the site's own
   crawl delay if that is longer), uses HTTPS only, and stays on hosts approved
   for that source. Redirects to other hosts are refused. Responses are cached
   with a bounded lifetime and transient errors are retried with backoff.
2. **Extraction.** Each source has its own adapter behind a common contract.
   Adapters read facts the vacancy page states explicitly (title, institution,
   remuneration, deadline, application link) from structured data where the
   source provides it and from labelled page sections otherwise. Each funding
   and deadline fact keeps a link to the official page that states it.
3. **Normalization.** Extracted facts are loaded into one strict, typed schema:
   controlled vocabularies for type and funding status, ISO country and
   currency codes, validated URLs and dates. A field that the page does not
   state stays `unknown`.
4. **Validation gate.** A record is publishable only if it has confirmed funding
   with evidence, a deadline with evidence (or an explicit rolling-application
   statement), an open status, a successful source check within the last 14
   days, an in-scope research topic, and HTTPS official and application links
   on approved hosts. Failing candidates stay in the queue with the reasons
   recorded.
5. **Duplicate detection.** Records are compared by source identifier, by
   canonical URL (tracking parameters removed) and by normalized title,
   institution and country. A possible duplicate blocks publication instead of
   being merged silently.
6. **Maintenance.** Published records are re-checked on every run. A record that
   disappears from a successful, fresh listing is marked closed and moved to the
   archive. Records whose stated deadline has passed are archived. If a source
   fails or only a stale cached copy is available, nothing is refreshed and
   nothing is closed.
7. **Generation.** The README tables, category and regional Markdown pages and
   the website JSON are all generated from the same publication-ready selection,
   so they cannot disagree. The website JSON is built from an explicit list of
   public fields.
8. **Verification and publication.** The run validates every record against the
   schema and publication policy, runs the offline test suite, and only then
   commits data changes and exports the public snapshot.

## Source adapter architecture

Adding a source means adding one adapter. The shared base class provides the
network behaviour (robots.txt, rate limiting, caching, retries, host
allowlisting, redirect control), so an adapter only describes how to find
vacancies and how to read one. Every adapter implements three operations:

- discover the vacancy URLs for the source,
- extract one vacancy page into the canonical schema,
- decide whether the vacancy is within the research scope.

Source behaviour is configured per source (enabled or not, rate limit, page
limits, approved hosts). A source whose terms or robots policy do not allow
automated collection stays disabled and can only be staged by hand, and staged
records from such a source are never published automatically. The public
[data policy](DATA_POLICY.md) lists what is published and what is not.

## Freshness and lifecycle

A published record moves through a small set of states:

```
candidate (pending) -> automatically validated -> published
                                   |                  |
                          held with blockers     closed or expired -> archived
```

Freshness is enforced twice: a record must have a successful vacancy-page check
within 14 days to be published, and the website hides records whose deadline has
passed in the visitor's browser and warns when the dataset itself is older than
14 days.

## Fault tolerance

- Each source runs in isolation. One failing source does not stop the others.
- A failed request is never treated as evidence that a vacancy closed.
- Stale cached responses are flagged. A scan that used one is not trusted for
  refreshing or closing records.
- Pipeline steps run independently and report their own outcome. Committing data
  and publishing require every gating step (publication, duplicates, archive,
  generation, validation and tests) to succeed.
- The workflow runs one publication at a time, so two runs cannot overwrite each
  other.

## Public export and synchronization

The public repository is updated from the private one by an exporter that is
deliberately strict:

- It copies only files named in an explicit allowlist, plus the generated
  listing pages. Nothing else in the private repository can be exported.
- It validates the website data against the public field list and a size limit
  before writing anything.
- It checks that the public checkout contains only expected files. Unexpected
  files or directories stop the export instead of being deleted.
- It refuses symlinks and reparse points on both sides, and refuses any path
  that would land outside the public checkout.
- It needs an independent public checkout, uses a separate narrowly scoped
  credential that is never written into URLs or files, and creates an ordinary
  commit with no history rewriting.

The exporter and its protections are covered by automated tests.

## Static website deployment

The website is plain HTML, CSS and JavaScript served from the public repository
by GitHub Pages. It loads one public JSON file and does all searching, filtering,
sorting and saving in the browser. There is no backend, no tracking and no
database. A content security policy restricts the page to its own files, and all
vacancy text is inserted as plain text, never as HTML. Saved opportunities stay
in the visitor's own browser.

Because the site is generated from the same JSON the README uses, a successful
daily run updates the Markdown listings and the website together.

## Current boundaries

The architecture is intentionally simple: JSON files in Git, sequential
collection, a handful of sources. The
[engineering case study](ENGINEERING.md#limitations-and-future-work) lists the
current limitations and the changes that would be needed to scale.
