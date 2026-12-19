# PhDOrbit

![PhDOrbit logo](assets/logo.svg)

**Funded PhD and postdoctoral opportunities in AI, computer science, telecommunications and engineering. Europe is the target scope.**

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Python](https://img.shields.io/badge/python-3.11-3776AB.svg?logo=python&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/automation-GitHub%20Actions-2088FF.svg?logo=githubactions&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/site-GitHub%20Pages-222222.svg?logo=github&logoColor=white)
![Active listings](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fmolkaat.github.io%2FPhDOrbit%2Fopportunities.json&query=%24.counts.total&label=active%20listings&color=0f766e)
![Last checked](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fmolkaat.github.io%2FPhDOrbit%2Fopportunities.json&query=%24.last_successful_check&label=last%20source%20check&color=0f766e)

**[Browse the website](https://molkaat.github.io/PhDOrbit/)** |
[RSS feed of new opportunities](https://molkaat.github.io/PhDOrbit/feed.xml) |
**[Share an official vacancy URL](https://github.com/Molkaat/PhDOrbit/issues/new?template=vacancy-url.yml)**

PhDOrbit lists only positions with confirmed funding, taken from official
institutional pages and refreshed every day. Coverage is still growing: it is
limited to the sources named below. See the current coverage under Project status.

## How we verify

- Funding or salary must be stated in the source and supported by evidence.
- Listings come from approved vacancy sources and include a checked application link.
- Active listings must have a successful source check within the last 14 days.
- We do not use AI to generate or guess vacancy details; unknown information is disclosed.

Automated validation is not personal review. Confirm details and eligibility with
the institution before applying.

## Project status

<!-- BEGIN GENERATED STATUS -->
**Active opportunities:** 34  
**Current coverage:** 2 countries (France, Netherlands); target scope: Europe  
**Latest successful vacancy-page check:** 2026-12-19
<!-- END GENERATED STATUS -->

## Engineering

PhDOrbit is an automated data pipeline, not a hand-edited list. A private engine
collects vacancies from official sources, checks each one against a written
publication policy, and publishes only what passes. A scheduled workflow runs it
daily and exports an allowlisted snapshot to this repository and the
[website](https://molkaat.github.io/PhDOrbit/).

```
Official sources -> Discovery -> Extraction -> Normalization -> Validation
   -> Duplicate check -> Maintenance -> Markdown and website data
   -> Offline tests -> Allowlisted export -> GitHub Pages
```

- Collection respects robots.txt and crawl delays, and uses public pages only.
- Records use a strict schema. Missing facts stay `unknown`, never guessed.
- Failures fail closed: a failed source or test publishes nothing and keeps the
  previous valid data.
- An offline test suite gates every run. The live counts in the badges above come
  from the published data.

Read more: [architecture](docs/ARCHITECTURE.md),
[engineering case study](docs/ENGINEERING.md) and the
[website engineering page](https://molkaat.github.io/PhDOrbit/engineering.html).

## Browse opportunities

<!-- BEGIN GENERATED BROWSE -->
### By type

- [Funded PhD positions](opportunities/phd.md)
- [Postdoctoral positions](opportunities/postdoc.md)

### By region

- [Europe](opportunities/europe.md)
<!-- END GENERATED BROWSE -->

Category and regional pages include detailed eligibility and validation notes.

## Latest publication-ready opportunities

Opportunities are collected from enabled sources and published only when they
pass funding, deadline, freshness, scope, source, and duplicate checks.
Incomplete or uncertain candidates remain staged for a later retry.

<!-- BEGIN GENERATED OPPORTUNITIES -->
| Institution | Country | Position | Funding | Deadline | Apply |
| --- | --- | --- | --- | --- | --- |
| Inria | France | Post-Doctorant F/H Cryptanalyse quantique des schémas post-quantiques à base de réseaux euclidiens et codes correcteurs | €2,788 gross | 2026-12-27 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10708/postuler) |
| Inria | France | PhD Position F/M SynthUS: differentiable domain randomisation for robust ultrasound foundation models | €2,300/mo gross | 2026-12-30 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10755/postuler) |
| Inria | France | Post-Doctorant F/H Cryptanalyse quantique de réseaux euclidiens | €2,927 gross | 2026-12-30 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10773/postuler) |
| Inria | France | PhD Position F/M Making Caches Predictable: Bounded Lifetime Monitoring and Management for Real-Time Systems | €2,300/mo gross | 2026-12-31 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10584/postuler) |
| Inria | France | PhD Position F/M Mean-field modeling of coupled single-cell–population dynamics with intercellular communication | €2,300/mo gross | 2026-12-31 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10682/postuler) |
| Inria | France | PhD Position F/M Multi-Level Multi-Objective Design Space Exploration for Chiplet-Based Systems | €2,300/mo gross | 2026-12-31 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10585/postuler) |
| Inria | France | Post-Doctoral Research Visit F/M Characterization of motion anomalies in videos: Application to the detection of AI-generated videos | €2,788/mo gross | 2026-12-31 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10370/postuler) |
| Inria | France | Post-Doctoral Research Visit F/M Learning crowd dynamics from real-world data | €2,788/mo gross | 2026-12-31 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10560/postuler) |
| Inria | France | Post-Doctoral Research Visit F/M Crowd dynamics data acquisition and processing for large-scale dataset construction | €2,788/mo gross | 2026-12-31 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10559/postuler) |
| Inria | France | Post-Doctoral Research Visit F/M Model placement in inference delivery networks | €2,788/mo gross | 2026-12-31 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2025-08759/postuler) |
| Inria | France | Post-Doctoral Research Visit F/M Reliability Assessment and Fault-Tolerance Methods for Cloud FPGA and PIM Accelerators | €2,927/mo gross | 2026-12-31 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10635/postuler) |
| Inria | France | Post-Doctoral Research Visit F/M Euro-3C : data management across computing continuum | €2,927/mo | 2026-12-31 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10672/postuler) |
| Inria | France | Post-Doctoral Research Visit F/M Safe Planning for Markov Decision Processes via Shielding | €2,927/mo gross | 2026-12-31 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10718/postuler) |
| Inria | France | Post-Doctorant F/H • Ce que les plateformes montrent, ce que les gens lisent : l'exposition à l'information des utilisateurs français | €2,927/mo gross | 2026-12-31 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10825/postuler) |
| Inria | France | Post-Doctorant F/H Audit des risques du ciblage algorithmique, de la publicité aux chatbots IA | €2,927/mo gross | 2026-12-31 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10826/postuler) |
| Inria | France | PhD Position F/M Foundational models for understanding plant-insect interactions using video-monitoring tools. | €2,300/mo gross | 2027-01-04 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10791/postuler) |
| Inria | France | PhD Position F/M Action Detection for improving autism diagnosis | €2,300/mo gross | 2027-01-04 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10787/postuler) |
| Inria | France | PhD Position F/M Semantic Communications for People Re-Identification based on Multiple Camera Flow Analysis | €2,300/mo gross | 2027-01-04 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10788/postuler) |
| Inria | France | Post-Doctoral Research Visit F/M Construction, enhancement and exploitation of a Knowledge graph for natural pests regulation in agronomy | €2,927/mo gross | 2027-01-04 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10793/postuler) |
| Inria | France | Post-Doctoral Research Visit F/M Postdoctoral Researcher in Neuro-Symbolic Explainability of Graph Neural Networks | paid position | 2027-01-06 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10798/postuler) |
| Inria | France | Post-Doctoral Research Visit F/M Postdoctoral Researcher (M/F) – Online Adaptation for a Safe Hybrid RL-MPC Control System Applied to the Manipulation of Deformable Objects | €2,927/mo gross | 2027-01-15 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10786/postuler) |
| Inria | France | Post-Doctorant F/H Evaluation d'un dispositif médical numérique par extrapolation de précédentes études | €2,927 gross | 2027-01-17 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10811/postuler) |
| Inria | France | Post-Doctoral Research Visit F/M Postdoc: Self-learning neural solvers for the fast simulation of natural flows | €2,927/mo gross | 2027-01-17 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10844/postuler) |
| Inria | France | Post-Doctoral Research Visit F/M Postdoc: Fast glacial landscape evolution model | €2,927/mo gross | 2027-01-17 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10843/postuler) |
| Inria | France | PhD Position F/M Synthetic Network Traffic Generation for Intrusion Detection Evaluation | €2,300/mo gross | 2027-01-26 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10752/postuler) |
| University of Twente (UT) | Netherlands | PhD Position on Self-healing, energy-aware non-terrestrial networks for 6G | €3,204–4,051/mo | 2027-01-30 | [Apply](https://www.academictransfer.com/en/jobs/366671/phd-position-on-self-healing-energy-aware-non-terrestrial-networks-for-6g/apply/) |
| Inria | France | Post-Doctoral Research Visit F/M Universality for Deriving Low-Complexity INR for Visual Compression Models | €2,788/mo gross | 2027-01-31 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10557/postuler) |
| Inria | France | Post-Doctoral Research Visit F/M \| Particle Picking and Identification in 2D Cryo-Electron Microscopy Images \| | €2,927/mo gross | 2027-02-03 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10792/postuler) |
| Inria | France | PhD Position F/M AI Agents and Privacy — Planning and Decision-Making with a Minimum of Personal Data | €2,300/mo gross | 2027-02-28 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10766/postuler) |
| Inria | France | Post-Doctoral Research Visit F/M Postdoctoral position in Quantum Information Theory | paid position | 2027-02-28 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10243/postuler) |
| Inria | France | Post-Doctoral Research Visit F/M Postdoc on Formal Models and Techniques for Self-Adaptation in Cloud Computing Systems | paid position | 2027-02-28 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10267/postuler) |
| Inria | France | Post-Doctoral Research Visit F/M Generalisable early classification of bovine embryo morphokinetic profiles from time-lapse videomicroscopy | €2,788/mo gross | 2027-03-31 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10546/postuler) |
| Inria | France | PhD Position F/M Crossing the Dimensional Divide—Transitional Visualizations of Molecules | €2,300/mo gross | 2027-04-30 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10743/postuler) |
| Inria | France | PhD Position F/M Visualization of the Plausibility and Bias for Data Resources used in a Geographic Digital Twin | €2,300/mo gross | 2027-04-30 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10501/postuler) |
<!-- END GENERATED OPPORTUNITIES -->

## Current functionality

- Inria public PhD and postdoctoral listings are discovered and individual
  official vacancy pages are extracted.
- AcademicTransfer public job pages are discovered and structured `JobPosting`
  data is extracted, respecting its 10-second `robots.txt` crawl delay.
- Extracted candidates are automatically checked against the publication
  policy. Confirmed funding, an official application link, a live deadline,
  fresh source information, scientific scope, and duplicate checks are
  required. Unknown international eligibility does not block publication and
  explicitly stated restrictions are displayed. Listings say whether they
  were automatically validated or manually verified.
- Validation, duplicate review, expired-record archiving, and Markdown
  generation run locally and in scheduled GitHub Actions. Successful validated
  data changes are committed directly to the default branch; uncertain
  candidates are skipped, not published. Applicants should confirm current
  details and eligibility on the institution's official page.
- EURAXESS search is not crawled: its robots policy disallows the search paths.
  Official URLs may be staged manually, but this disabled source is not
  automatically publishable.

See [source access notes](docs/DATA_POLICY.md) for what is enabled and why.

## Planned functionality

Additional European sources can be added after their access terms and collection
mechanisms are verified. A source is only enabled when its terms allow it. No AI
or LLM-based extraction is used; automatic validation does not mean a person has
reviewed the listing.

## Contribute

Know of a funded position we are missing? Use the
[vacancy URL form](https://github.com/Molkaat/PhDOrbit/issues/new?template=vacancy-url.yml)
to share its official page. Nothing is published straight from an issue: a
vacancy appears only after it passes the same automatic checks as every other
listing. Read [CONTRIBUTING.md](CONTRIBUTING.md) for the details. Listings can
change or close without notice; always confirm details with the institution
before applying.

⭐ Star this repository to support the project.
