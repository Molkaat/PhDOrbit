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
**Active opportunities:** 88  
**Current coverage:** 2 countries (France, Netherlands); target scope: Europe  
**Latest successful vacancy-page check:** 2026-12-26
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
| Maastro | Netherlands | Postdoctoral Researcher AI & Cancer Imaging | €4,824–7,269/mo | 2026-12-27 | [Apply](https://www.academictransfer.com/en/jobs/366099/postdoctoral-researcher-ai-cancer-imaging/apply/) |
| Inria | France | PhD Position F/M SynthUS: differentiable domain randomisation for robust ultrasound foundation models | €2,300/mo gross | 2026-12-30 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10755/postuler) |
| Inria | France | Post-Doctorant F/H Cryptanalyse quantique de réseaux euclidiens | €2,927 gross | 2026-12-30 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10773/postuler) |
| Inria | France | PhD Position F/M Making Caches Predictable: Bounded Lifetime Monitoring and Management for Real-Time Systems | €2,300/mo gross | 2026-12-31 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10584/postuler) |
| Inria | France | PhD Position F/M Mean-field modeling of coupled single-cell–population dynamics with intercellular communication | €2,300/mo gross | 2026-12-31 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10682/postuler) |
| Inria | France | PhD Position F/M Multi-Level Multi-Objective Design Space Exploration for Chiplet-Based Systems | €2,300/mo gross | 2026-12-31 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10585/postuler) |
| University of Twente (UT) | Netherlands | PhD position: Ultra-high-current power supplies for AI processors in satellites | €3,204–4,051/mo | 2026-12-31 | [Apply](https://www.academictransfer.com/en/jobs/365679/phd-position-ultra-high-current-power-supplies-for-ai-processors-in-satellites/apply/) |
| University of Twente (UT) | Netherlands | PhD position: Smart latching current limiters with AI-based anomaly detection for spacecraft | €3,204–4,051/mo | 2026-12-31 | [Apply](https://www.academictransfer.com/en/jobs/365680/phd-position-smart-latching-current-limiters-with-ai-based-anomaly-detection-for-spacecraft/apply/) |
| Delft University of Technology (TU Delft) | Netherlands | PhD Positions Wireless Comms, Computer Networks, Satellite Systems and Cybersecurity | €3,204–4,051/mo | 2026-12-31 | [Apply](https://www.academictransfer.com/en/jobs/365796/phd-positions-wireless-comms-computer-networks-satellite-systems-and-cybersecurity/apply/) |
| University of Twente (UT) | Netherlands | PhD position AI-driven RAN management schemes for resilient & sustainable 6G | €3,204–4,051/mo | 2026-12-31 | [Apply](https://www.academictransfer.com/en/jobs/365915/phd-position-ai-driven-ran-management-schemes-for-resilient-sustainable-6g/apply/) |
| Inria | France | Post-Doctoral Research Visit F/M Characterization of motion anomalies in videos: Application to the detection of AI-generated videos | €2,788/mo gross | 2026-12-31 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10370/postuler) |
| Inria | France | Post-Doctoral Research Visit F/M Learning crowd dynamics from real-world data | €2,788/mo gross | 2026-12-31 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10560/postuler) |
| Inria | France | Post-Doctoral Research Visit F/M Crowd dynamics data acquisition and processing for large-scale dataset construction | €2,788/mo gross | 2026-12-31 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10559/postuler) |
| Inria | France | Post-Doctoral Research Visit F/M Model placement in inference delivery networks | €2,788/mo gross | 2026-12-31 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2025-08759/postuler) |
| Inria | France | Post-Doctoral Research Visit F/M Reliability Assessment and Fault-Tolerance Methods for Cloud FPGA and PIM Accelerators | €2,927/mo gross | 2026-12-31 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10635/postuler) |
| Inria | France | Post-Doctoral Research Visit F/M Euro-3C : data management across computing continuum | €2,927/mo | 2026-12-31 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10672/postuler) |
| Inria | France | Post-Doctoral Research Visit F/M Safe Planning for Markov Decision Processes via Shielding | €2,927/mo gross | 2026-12-31 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10718/postuler) |
| Inria | France | Post-Doctorant F/H • Ce que les plateformes montrent, ce que les gens lisent : l'exposition à l'information des utilisateurs français | €2,927/mo gross | 2026-12-31 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10825/postuler) |
| Inria | France | Post-Doctorant F/H Audit des risques du ciblage algorithmique, de la publicité aux chatbots IA | €2,927/mo gross | 2026-12-31 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10826/postuler) |
| Tilburg University | Netherlands | Postdoctoral Researcher in AI for Understanding Visual Narratives | €3,546–4,728/mo | 2026-12-31 | [Apply](https://www.academictransfer.com/en/jobs/365224/postdoctoral-researcher-in-ai-for-understanding-visual-narratives/apply/) |
| University of Amsterdam (UvA) | Netherlands | Postdoctoral researcher in mechanistic interpretability for geometric deep learning | €3,706–5,760/mo | 2026-12-31 | [Apply](https://www.academictransfer.com/en/jobs/366275/postdoctoral-researcher-in-mechanistic-interpretability-for-geometric-deep-learning/apply/) |
| Eindhoven University of Technology (TU/e) | Netherlands | PhD in Fast Controlled Photonic Integrated Switches for High Performance Artificial Intelligence Compute Clusters | €3,204–4,051/mo | 2027-01-03 | [Apply](https://www.academictransfer.com/en/jobs/363735/phd-in-fast-controlled-photonic-integrated-switches-for-high-performance-artificial-intelligence-compute-clusters/apply/) |
| Eindhoven University of Technology (TU/e) | Netherlands | PhD In Next-Generation Mechanistic/AI (hybrid) Modeling for Coronary Artery Disease | €3,204–4,051/mo | 2027-01-03 | [Apply](https://www.academictransfer.com/en/jobs/366281/phd-in-next-generation-mechanisticai-hybrid-modeling-for-coronary-artery-disease/apply/) |
| Eindhoven University of Technology (TU/e) | Netherlands | PhD In AI-Driven Decision Support for Cardiac Surgery | €3,204–4,051/mo | 2027-01-03 | [Apply](https://www.academictransfer.com/en/jobs/366294/phd-in-ai-driven-decision-support-for-cardiac-surgery/apply/) |
| University of Twente (UT) | Netherlands | PhD position: Data-driven support for women at work during the menopausal transition | €3,204–4,051/mo | 2027-01-03 | [Apply](https://www.academictransfer.com/en/jobs/366315/phd-position-data-driven-support-for-women-at-work-during-the-menopausal-transition/apply/) |
| Eindhoven University of Technology (TU/e) | Netherlands | Postdoc In Cyber-Physical Wireless Security | €4,422–5,760/mo | 2027-01-03 | [Apply](https://www.academictransfer.com/en/jobs/366034/postdoc-in-cyber-physical-wireless-security/apply/) |
| Eindhoven University of Technology (TU/e) | Netherlands | PostDoc In Agentic AI and Clinical Data Infrastructures | €4,422–5,760/mo | 2027-01-03 | [Apply](https://www.academictransfer.com/en/jobs/366282/postdoc-in-agentic-ai-and-clinical-data-infrastructures/apply/) |
| Inria | France | PhD Position F/M Foundational models for understanding plant-insect interactions using video-monitoring tools. | €2,300/mo gross | 2027-01-04 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10791/postuler) |
| Inria | France | PhD Position F/M Action Detection for improving autism diagnosis | €2,300/mo gross | 2027-01-04 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10787/postuler) |
| Inria | France | PhD Position F/M Semantic Communications for People Re-Identification based on Multiple Camera Flow Analysis | €2,300/mo gross | 2027-01-04 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10788/postuler) |
| Delft University of Technology (TU Delft) | Netherlands | PhD Position Understanding Incentives for Software Reuse | €3,204–4,051/mo | 2027-01-04 | [Apply](https://www.academictransfer.com/en/jobs/365669/phd-position-understanding-incentives-for-software-reuse/apply/) |
| Delft University of Technology (TU Delft) | Netherlands | PhD Position Statistical and Machine Learning Descriptors for Metallic Microstructures | €3,204–4,051/mo | 2027-01-04 | [Apply](https://www.academictransfer.com/en/jobs/365745/phd-position-statistical-and-machine-learning-descriptors-for-metallic-microstructures/apply/) |
| Eindhoven University of Technology (TU/e) | Netherlands | PhD on Hardware-Accelerated Edge AI | €3,204–4,051/mo | 2027-01-04 | [Apply](https://www.academictransfer.com/en/jobs/366163/phd-on-hardware-accelerated-edge-ai/apply/) |
| Inria | France | Post-Doctoral Research Visit F/M Construction, enhancement and exploitation of a Knowledge graph for natural pests regulation in agronomy | €2,927/mo gross | 2027-01-04 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10793/postuler) |
| Wageningen University & Research | Netherlands | Postdoc AI-Enabled Decision Support and Data Integration | €3,706–5,760/mo | 2027-01-04 | [Apply](https://www.academictransfer.com/en/jobs/365242/postdoc-ai-enabled-decision-support-and-data-integration/apply/) |
| University Medical Centre Groningen (UMCG) | Netherlands | Postdoc in Deep Learning Propensity Weighting for Radiotherapy | €3,724/mo | 2027-01-04 | [Apply](https://www.academictransfer.com/en/jobs/366371/postdoc-in-deep-learning-propensity-weighting-for-radiotherapy/apply/) |
| Vrije Universiteit Amsterdam (VU) | Netherlands | Postdoctoral Researcher: Leadership, AI and the Future of Work | €3,706–5,760/mo | 2027-01-05 | [Apply](https://www.academictransfer.com/en/jobs/365775/postdoctoral-researcher-leadership-ai-and-the-future-of-work/apply/) |
| Inria | France | Post-Doctoral Research Visit F/M Postdoctoral Researcher in Neuro-Symbolic Explainability of Graph Neural Networks | paid position | 2027-01-06 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10798/postuler) |
| Utrecht University | Netherlands | Postdoctoral Researcher: Regulating the Human Labour Behind AI | €3,706–5,760/mo | 2027-01-06 | [Apply](https://www.academictransfer.com/en/jobs/365977/postdoctoral-researcher-regulating-the-human-labour-behind-ai/apply/) |
| University Medical Centre Groningen (UMCG) | Netherlands | PhD position: Safe deployment of semi-autonomous AI in radiology | €3,217/mo | 2027-01-07 | [Apply](https://www.academictransfer.com/en/jobs/365856/phd-position-safe-deployment-of-semi-autonomous-ai-in-radiology/apply/) |
| University Medical Centre Groningen (UMCG) | Netherlands | PhD position in flexible printed electronics and sensing for smart vascular impl | €3,217/mo | 2027-01-13 | [Apply](https://www.academictransfer.com/en/jobs/365988/phd-position-in-flexible-printed-electronics-and-sensing-for-smart-vascular-impl/apply/) |
| University of Amsterdam (UvA) | Netherlands | Two PhD Positions in AI for Science at the University of Amsterdam | €3,204–4,051/mo | 2027-01-15 | [Apply](https://www.academictransfer.com/en/jobs/365229/two-phd-positions-in-ai-for-science-at-the-university-of-amsterdam/apply/) |
| Delft University of Technology (TU Delft) | Netherlands | PhD Position Computer Security and Applied Cryptography | €3,204–4,051/mo | 2027-01-15 | [Apply](https://www.academictransfer.com/en/jobs/366084/phd-position-computer-security-and-applied-cryptography/apply/) |
| University of Amsterdam (UvA) | Netherlands | PhD in Bayesian Statistics and Deep Learning | €3,204–4,051/mo | 2027-01-15 | [Apply](https://www.academictransfer.com/en/jobs/366090/phd-in-bayesian-statistics-and-deep-learning/apply/) |
| University of Groningen | Netherlands | PhD position in Responsible AI | €3,204–4,051/mo | 2027-01-15 | [Apply](https://www.academictransfer.com/en/jobs/366105/phd-position-in-responsible-ai/apply/) |
| Delft University of Technology (TU Delft) | Netherlands | PhD Position Biodegradable Wireless Implants for Peripheral Nerve Regeneration | €3,204–4,051/mo | 2027-01-15 | [Apply](https://www.academictransfer.com/en/jobs/366229/phd-position-biodegradable-wireless-implants-for-peripheral-nerve-regeneration/apply/) |
| Maastricht University (UM) | Netherlands | PhD Candidate in 3D integrative mass spectrometry based molecular imaging and automation | €3,204–4,051/mo | 2027-01-15 | [Apply](https://www.academictransfer.com/en/jobs/366477/phd-candidate-in-3d-integrative-mass-spectrometry-based-molecular-imaging-and-automation/apply/) |
| Inria | France | Post-Doctoral Research Visit F/M Postdoctoral Researcher (M/F) – Online Adaptation for a Safe Hybrid RL-MPC Control System Applied to the Manipulation of Deformable Objects | €2,927/mo gross | 2027-01-15 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10786/postuler) |
| Inria | France | Post-Doctoral Research Visit F/M Calibrating stochastic closure models for ocean simulation | paid position | 2027-01-15 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10830/postuler) |
| DIFFER | Netherlands | Postdoc in AI-Driven Catalyst Discovery for Ammonia Synthesis (F/M/X) | €3,775–5,988/mo | 2027-01-15 | [Apply](https://www.academictransfer.com/en/jobs/366804/postdoc-in-ai-driven-catalyst-discovery-for-ammonia-synthesis-fmx/apply/) |
| University of Twente (UT) | Netherlands | PhD position in IC Design group | €3,204–4,051/mo | 2027-01-16 | [Apply](https://www.academictransfer.com/en/jobs/362809/phd-position-in-ic-design-group/apply/) |
| Delft University of Technology (TU Delft) | Netherlands | Two PhD Positions Cyber Security of Digital Substations for Power Grids Using AI | €3,204–4,051/mo | 2027-01-17 | [Apply](https://www.academictransfer.com/en/jobs/366452/two-phd-positions-cyber-security-of-digital-substations-for-power-grids-using-ai/apply/) |
| Delft University of Technology (TU Delft) | Netherlands | Two PhD Positions Power System Resilience to Cyber Attacks Using AI | €3,204–4,051/mo | 2027-01-17 | [Apply](https://www.academictransfer.com/en/jobs/366453/two-phd-positions-power-system-resilience-to-cyber-attacks-using-ai/apply/) |
| Inria | France | Post-Doctorant F/H Evaluation d'un dispositif médical numérique par extrapolation de précédentes études | €2,927 gross | 2027-01-17 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10811/postuler) |
| Inria | France | Post-Doctoral Research Visit F/M Postdoc: Self-learning neural solvers for the fast simulation of natural flows | €2,927/mo gross | 2027-01-17 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10844/postuler) |
| Inria | France | Post-Doctoral Research Visit F/M Postdoc: Fast glacial landscape evolution model | €2,927/mo gross | 2027-01-17 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10843/postuler) |
| Eindhoven University of Technology (TU/e) | Netherlands | Postdoc in Human-Centred AI: Behavioural Interpretation, Explainability and AI Literacy | €4,422–5,760/mo | 2027-01-17 | [Apply](https://www.academictransfer.com/en/jobs/366510/postdoc-in-human-centred-ai-behavioural-interpretation-explainability-and-ai-literacy/apply/) |
| Eindhoven University of Technology (TU/e) | Netherlands | Postdoc In Vision-Action Models for Industrial Robotic Manipulation | €4,422–5,760/mo | 2027-01-17 | [Apply](https://www.academictransfer.com/en/jobs/366548/postdoc-in-vision-action-models-for-industrial-robotic-manipulation/apply/) |
| Eindhoven University of Technology (TU/e) | Netherlands | PhD in Power Electronics, Control and Grid Integration of Critical-Raw-Material-Reduced Wind Turbines | €3,204–4,051/mo | 2027-01-21 | [Apply](https://www.academictransfer.com/en/jobs/366719/phd-in-power-electronics-control-and-grid-integration-of-critical-raw-material-reduced-wind-turbines/apply/) |
| Eindhoven University of Technology (TU/e) | Netherlands | PhD In heterogeneous photonic integration for microwave photonics | €3,204–4,051/mo | 2027-01-24 | [Apply](https://www.academictransfer.com/en/jobs/366729/phd-in-heterogeneous-photonic-integration-for-microwave-photonics/apply/) |
| Eindhoven University of Technology (TU/e) | Netherlands | Postdoc In heterogeneous photonic integration for microwave photonics | €4,422–5,760/mo | 2027-01-24 | [Apply](https://www.academictransfer.com/en/jobs/366728/postdoc-in-heterogeneous-photonic-integration-for-microwave-photonics/apply/) |
| University of Twente (UT) | Netherlands | PhD position ‘Restoring victims’ agency and communion through AI simulated encounters: VR-aided victim-offender mediation’ | €3,204–4,051/mo | 2027-01-25 | [Apply](https://www.academictransfer.com/en/jobs/366316/phd-position-restoring-victims-agency-and-communion-through-ai-simulated-encounters-vr-aided-victim-offender-mediation/apply/) |
| Inria | France | PhD Position F/M Synthetic Network Traffic Generation for Intrusion Detection Evaluation | €2,300/mo gross | 2027-01-26 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10752/postuler) |
| Leiden University | Netherlands | PhD candidate in sustainability assessment of electronics made from leaves (1.0 FTE) | €3,204–4,051/mo | 2027-01-28 | [Apply](https://www.academictransfer.com/en/jobs/366067/phd-candidate-in-sustainability-assessment-of-electronics-made-from-leaves-10-fte/apply/) |
| Leiden University | Netherlands | Postdoc in sustainability assessment of electronics made from leaves (1.0 FTE) | €3,706–5,760/mo | 2027-01-28 | [Apply](https://www.academictransfer.com/en/jobs/366544/postdoc-in-sustainability-assessment-of-electronics-made-from-leaves-10-fte/apply/) |
| University of Twente (UT) | Netherlands | PhD Position on Self-healing, energy-aware non-terrestrial networks for 6G | €3,204–4,051/mo | 2027-01-30 | [Apply](https://www.academictransfer.com/en/jobs/366671/phd-position-on-self-healing-energy-aware-non-terrestrial-networks-for-6g/apply/) |
| Eindhoven University of Technology (TU/e) | Netherlands | PhD in Super-Resolution microscopy of clinical biopsies for AI-driven precision medicine | €3,204–4,051/mo | 2027-01-30 | [Apply](https://www.academictransfer.com/en/jobs/366164/phd-in-super-resolution-microscopy-of-clinical-biopsies-for-ai-driven-precision-medicine/apply/) |
| Tilburg University | Netherlands | PhD researcher on AI-assisted reverse engineering of integrated circuits (1 FTE) | €3,059–3,881/mo | 2027-01-31 | [Apply](https://www.academictransfer.com/en/jobs/365894/phd-researcher-on-ai-assisted-reverse-engineering-of-integrated-circuits-1-fte/apply/) |
| Delft University of Technology (TU Delft) | Netherlands | PhD Position World Models and Control for Complex Robot Embodiments | €3,204–4,051/mo | 2027-01-31 | [Apply](https://www.academictransfer.com/en/jobs/366266/phd-position-world-models-and-control-for-complex-robot-embodiments/apply/) |
| University of Amsterdam (UvA) | Netherlands | PhD Position Digital Twin Classic/Quantum Networks | €3,204–4,051/mo | 2027-01-31 | [Apply](https://www.academictransfer.com/en/jobs/366394/phd-position-digital-twin-classicquantum-networks/apply/) |
| Leiden University Medical Center (LUMC) | Netherlands | PhD Candidate – Interactive Explainable AI for Dynamic Risk Prediction: Counterfactual Reasoning and User Interfaces | €3,217–4,077/mo | 2027-01-31 | [Apply](https://www.academictransfer.com/en/jobs/366454/phd-candidate-interactive-explainable-ai-for-dynamic-risk-prediction-counterfactual-reasoning-and-user-interfaces/apply/) |
| University of Twente (UT) | Netherlands | PhD position in low-power edge AI for wildlife monitoring | €3,204–4,051/mo | 2027-01-31 | [Apply](https://www.academictransfer.com/en/jobs/366593/phd-position-in-low-power-edge-ai-for-wildlife-monitoring/apply/) |
| Inria | France | Post-Doctoral Research Visit F/M Universality for Deriving Low-Complexity INR for Visual Compression Models | €2,788/mo gross | 2027-01-31 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10557/postuler) |
| Centrum Wiskunde en Informatica (CWI) | Netherlands | PhD student (m/f/x) on the subject of Generative AI and more | €2,407–3,989/mo | 2027-02-01 | [Apply](https://www.academictransfer.com/en/jobs/366443/phd-student-mfx-on-the-subject-of-generative-ai-and-more/apply/) |
| Inria | France | Post-Doctoral Research Visit F/M \| Particle Picking and Identification in 2D Cryo-Electron Microscopy Images \| | €2,927/mo gross | 2027-02-03 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10792/postuler) |
| Inria | France | PhD Position F/M Inverse problems for stochastic models under location uncertainty applied to ocean dynamics | €2,300/mo gross | 2027-02-15 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10831/postuler) |
| Tilburg University | Netherlands | PhD Candidate to develop a 4-year PhD project on the topic: Who Holds the Power? Public–Private Partnerships in the Age of AI | €3,204–4,051/mo | 2027-02-19 | [Apply](https://www.academictransfer.com/en/jobs/366590/phd-candidate-to-develop-a-4-year-phd-project-on-the-topic-who-holds-the-power-publicprivate-partnerships-in-the-age-of-ai/apply/) |
| AMOLF | Netherlands | PhD student: Programmable optomechanical networks as microscopic machines | €3,115/mo | 2027-02-21 | [Apply](https://www.academictransfer.com/en/jobs/366823/phd-student-programmable-optomechanical-networks-as-microscopic-machines/apply/) |
| University of Groningen | Netherlands | PhD position in Event-Based Optical Flow and Egomotion Estimation for Robot Navigation | €3,204–4,051/mo | 2027-02-26 | [Apply](https://www.academictransfer.com/en/jobs/366632/phd-position-in-event-based-optical-flow-and-egomotion-estimation-for-robot-navigation/apply/) |
| Inria | France | PhD Position F/M AI Agents and Privacy — Planning and Decision-Making with a Minimum of Personal Data | €2,300/mo gross | 2027-02-28 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10766/postuler) |
| Inria | France | Post-Doctoral Research Visit F/M Postdoctoral position in Quantum Information Theory | paid position | 2027-02-28 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10243/postuler) |
| Inria | France | Post-Doctoral Research Visit F/M Postdoc on Formal Models and Techniques for Self-Adaptation in Cloud Computing Systems | paid position | 2027-02-28 | [Apply](https://jobs.inria.fr/public/classic/en/offres/2026-10267/postuler) |
| University of Groningen | Netherlands | Postdoc in Artificial Intelligence-Assisted Molecular Simulations | €4,422–4,763/mo | 2027-02-28 | [Apply](https://www.academictransfer.com/en/jobs/365986/postdoc-in-artificial-intelligence-assisted-molecular-simulations/apply/) |
| Vrije Universiteit Amsterdam (VU) | Netherlands | PhD: AI for early detection of cardiometabolic diseases using oral health data | €3,204–4,051/mo | 2027-03-01 | [Apply](https://www.academictransfer.com/en/jobs/365626/phd-ai-for-early-detection-of-cardiometabolic-diseases-using-oral-health-data/apply/) |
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
