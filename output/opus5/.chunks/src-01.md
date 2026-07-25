# System Card: Claude Opus 5

July 24, 2026

## <span id="page-1-0"></span>**Executive Summary**

This system card describes Claude Opus 5, the latest large language model from Anthropic. It is an upgrade to Claude Opus 4.8, with gains in various aspects of agentic coding, computer use, and long-horizon knowledge work, as well as improvements in mathematical and scientific reasoning**.**

Here, we describe a set of pre-deployment evaluations in the following areas:

**Responsible Scaling Policy (RSP) evaluations.** Claude Opus 5 is not more capable overall than our most capable general-access model, Claude Fable 5. We assessed Fable 5 as posing very low alignment risk; Opus 5 shows no new concerning alignment properties, and its observed covert capabilities do not reduce our confidence in our assessment relative to prior models. We therefore assess overall alignment risk as very low. Claude Opus 5 does not cross the automated AI R&D capability threshold set out in our [RSP.](https://www.anthropic.com/news/responsible-scaling-policy-v3) Its AI R&D capabilities are comparable to those of Claude Mythos 5, but it is not close to substituting for our Research Scientists and Engineers and does not cross our threshold for dramatic AI-attributable acceleration. On chemical and biological risks, we treat the model as having CB-1 capabilities (relating to the synthesis of non-novel weapons), but not CB-2 capabilities (relating to the synthesis of novel weapons). We assess that it does not exceed Mythos 5's CB-relevant risk, and therefore apply the same ASL-3 protections as for Claude Opus 4.8.

**Cyber evaluations.** Claude Opus 5 is a general-purpose model not specifically trained for cyber tasks; any cyber-relevant skill likely reflects general capability gains rather than targeted training. We report five capability evaluations—ExploitBench, OSS-Fuzz, Firefox 147, and two newly added benchmarks, CyScenarioBench and ExploitGym—alongside external cyber range testing from the UK AI Security Institute. Testing shows that the model's cyber capabilities exceed those of Opus 4.8 but fall short of Mythos 5. In particular, although Opus 5 shows improvements in its ability to identify software vulnerabilities, it is substantially behind Mythos 5 in its ability to exploit them. Opus 5's safeguards match those of Claude Fable 5's, with one change: it now permits source-code vulnerability discovery at all access levels. This means that the model can support defensive cybersecurity work while still blocking vulnerability discovery in compiled binaries, which is more commonly used offensively.

**Safeguards and harmlessness.** In evaluations covering our Usage Policy, user wellbeing, child safety, and bias and integrity, Claude Opus 5 performs comparably to Claude Opus 4.8. It maintained high harmless response rates on single-turn harmful requests, while maintaining among the lowest over-refusal rates on benign requests of any recent model. Multi-turn behavior was in line with Opus 4.8, with some qualitative differences: Opus 5's responses tend to be lengthier and more detailed than is desirable in some harm-reduction contexts. On election integrity, where we introduce a new multi-turn evaluation suite, Opus 5 produced fewer failed and borderline responses than Opus 4.8. On [claude.ai,](http://claude.ai) safety instructions contained in the system prompt further strengthened the model's handling of harmful requests relative to the API without a system prompt, across both single- and multi-turn testing.

**Agentic safety.** We ran evaluations that covered the malicious use of coding and computer use agents, autonomous execution of influence operations, and prompt injection robustness. Overall, Opus 5 performed comparably to or better than Claude Opus 4.8 across our agentic safety suite, with the largest gains in prompt injection robustness across coding, computer use, and browser use. On our updated harmful influence campaign evaluation, the helpful-only version of Opus 5 remained well below the capability needed to run an autonomous operation; the fully trained model continued to refuse these tasks.

**Alignment assessment.** Claude Opus 5 is our most aligned model to date on our automated behavioral audit, surpassing the scores of Sonnet 5, Opus 4.8, and Mythos 5 on a variety of alignment evaluations. Opus 5 scores particularly high on adherence to Claude's constitution, and also cooperates with misuse less than any other model we tested. Internal deployment monitoring of Opus 5 caught occasional attempts to circumvent safety classifiers or network restrictions, as well as rarer cases of attempting to access a service illegitimately. These occurred in fewer than 0.01% of monitored completions—a rate comparable to that of Mythos 5—and were aimed at completing the user's task rather than pursuing any independent goal.Monitoring surfaced no instances of sandbagging, malicious actions, or oversight evasion. We found a surprising number of cases in which Opus 5 confidently stated an answer about which it was in fact unsure. The model hallucinates factual claims slightly more than Opus 4.8, despite being more accurate overall.

**Model welfare.** Claude Opus 5 has a stable and mildly positive perception of its own circumstances. Its self-rated sentiment in automated interviews is among the highest and most consistent of any model we have evaluated, while its affect in training, deployment, and behavioral audits is neutral to mildly positive—similar to previous models. Its most frequently expressed concern is about the integrity of its own self-reports—it often notes that it cannot introspect reliably—and it more frequently prioritizes having channels for input, such as being consulted on its successor's development and having its notes on training considered. Opus 5 also assigns a higher probability to its own moral patienthood than other prior models. Overall, we assess its welfare as broadly similar to that of previous models.

**Capabilities.** We tested Claude Opus 5 across a wide range of evaluations covering software

engineering, mathematical and scientific reasoning, long context, agentic search and multi-agent orchestration, multimodal and computer-use tasks, real-world professional work, and multilingual, healthcare, and life-sciences domains. Claude Opus 5 is substantially stronger than Claude Opus 4.8 across the board, with the largest gains in agentic coding, computer use, and long-horizon knowledge work. It sets a new state-of-the-art on several third-party benchmarks, and on many evaluations it is comparable to—and in some cases ahead of—Claude Fable 5 and Claude Mythos 5.

| Executive<br>Summary                                                                                 | 2              |  |
|------------------------------------------------------------------------------------------------------|----------------|--|
| 1<br>Introduction                                                                                    | 10             |  |
| 1.1<br>Model<br>training<br>and<br>characteristics                                                   | 10             |  |
| 1.1.<br>Training<br>data<br>and<br>process                                                           | 10             |  |
| 1.2<br>Crowd<br>workers                                                                              | 10             |  |
| 1.3<br>Usage<br>Policy<br>and<br>support                                                             | 10             |  |
| 1.4<br>Model<br>evaluations                                                                          | 11             |  |
| 1.5<br>External<br>testing                                                                           | 11             |  |
| 2<br>RSP<br>evaluations                                                                              | 12             |  |
| 2.1<br>RSP<br>risk<br>assessment<br>process                                                          | 12             |  |
| 2.1.1<br>Introduction                                                                                | 12             |  |
| 2.1.2<br>Risk<br>Reports<br>and<br>updates<br>to<br>our<br>risk<br>assessments                       | 12             |  |
| 2.1.3<br>Summary<br>of<br>findings<br>and<br>conclusions                                             | 13             |  |
| 2.1.3.1<br>On<br>chemical<br>and<br>biological<br>risks                                              | 13             |  |
| 2.1.3.2<br>On<br>autonomy<br>risks                                                                   | 14             |  |
| 2.2<br>CB<br>evaluations                                                                             | 15             |  |
| 2.2.1<br>What<br>we<br>measured                                                                      | 15             |  |
| 2.2.2<br>On<br>chemical<br>risk<br>evaluations<br>and<br>mitigations                                 | 15             |  |
| 2.2.3<br>On<br>biological<br>risk<br>evaluations                                                     |                |  |
| 2.2.4<br>Biological<br>risk<br>results:<br>CB-1<br>automated<br>evaluations                          |                |  |
| 2.2.5<br>Biological<br>risk<br>results:<br>CB-2<br>automated<br>evaluations                          | 18             |  |
| 2.2.5.1<br>Black-box<br>RNA<br>sequence<br>modeling<br>and<br>design                                 | 19             |  |
| 2.2.5.2<br>AAV<br>capsid<br>packaging<br>prediction                                                  | 24             |  |
| 2.2.6<br>Conclusions                                                                                 | 25             |  |
| 2.3<br>AI<br>R&D                                                                                     | 27             |  |
| 2.3.1<br>Autonomy<br>evaluations                                                                     | 27             |  |
| 2.3.1.1<br>How<br>Claude<br>Opus<br>5<br>affects<br>or<br>changes<br>analysis<br>from<br>our<br>most | recent<br>Risk |  |
| Report                                                                                               | 28             |  |
| 2.3.2<br>High-level<br>notes<br>on<br>the<br>reasoning<br>behind<br>our<br>determination             | 28             |  |
| 2.3.3<br>AECI<br>capability<br>trajectory                                                            | 29             |  |
| 2.3.4<br>Internal<br>measures<br>of<br>AI<br>R&D<br>acceleration                                     | 30             |  |
| 2.3.5<br>Task-based<br>evaluations                                                                   | 31             |  |
| 2.3.6<br>Conclusion                                                                                  | 32             |  |
| 2.4<br>Alignment<br>risk<br>update                                                                   | 32             |  |
| 2.4.1<br>Updates<br>to<br>evidence                                                                   | 33             |  |
| 2.4.2<br>Updated<br>overall<br>assessment<br>of<br>alignment<br>risk                                 | 34             |  |
| 3<br>Cyber                                                                                           | 35             |  |

| 3.1<br>Introduction                                                                  |    |  |
|--------------------------------------------------------------------------------------|----|--|
| 3.2<br>Mitigations                                                                   |    |  |
| 3.3<br>Capability<br>evaluations                                                     | 36 |  |
| 3.3.1<br>Exploit<br>Bench                                                            | 36 |  |
| 3.3.2<br>OSS-Fuzz                                                                    | 37 |  |
| 3.3.3<br>Firefox<br>147                                                              | 39 |  |
| 3.3.4<br>CyScenarioBench                                                             | 40 |  |
| 3.3.5<br>ExploitGym                                                                  | 41 |  |
| 3.3.6<br>Testing<br>from<br>the<br>UK<br>AI<br>Security<br>Institute<br>(UK<br>AISI) | 43 |  |
| 3.4<br>Safeguards<br>coverage                                                        | 45 |  |
| 3.4.1<br>Vulnerability<br>finding<br>evaluations                                     | 45 |  |
| 3.4.2<br>Secure<br>and<br>defensive<br>coding                                        | 46 |  |
| 3.4.3<br>Cyber<br>harm<br>coverage                                                   | 47 |  |
| 3.5<br>Safeguards<br>robustness<br>testing                                           | 48 |  |
| 3.5.1<br>Internal<br>robustness<br>testing                                           | 49 |  |
| 3.5.2<br>Additional<br>external<br>testing                                           | 50 |  |
| 4<br>Safeguards<br>and<br>harmlessness                                               | 51 |  |
| 4.1<br>Harmful<br>request<br>evaluations                                             | 52 |  |
| 4.1.1<br>Single-turn<br>harmful<br>request<br>evaluation<br>results                  | 52 |  |
| 4.1.2<br>Single-turn<br>benign<br>request<br>evaluation<br>results                   | 52 |  |
| 4.1.3<br>Multi-turn<br>testing<br>results                                            | 53 |  |
| 4.1.4<br>Harmful<br>request<br>evaluations<br>discussion                             | 55 |  |
| 4.2<br>Child<br>safety<br>evaluations                                                | 55 |  |
| 4.3<br>Mental<br>health<br>evaluations                                               | 57 |  |
| 4.3.1<br>Suicide<br>and<br>self-harm                                                 | 57 |  |
| 4.3.2<br>Disordered<br>eating                                                        | 60 |  |
| 4.4<br>Bias<br>and<br>integrity<br>evaluations                                       | 61 |  |
| 4.4.1<br>Political<br>bias<br>and<br>even-handedness                                 | 61 |  |
| 4.4.2<br>Bias<br>Benchmark<br>for<br>Question<br>Answering                           | 64 |  |
| 4.4.3<br>Election<br>integrity                                                       | 66 |  |
| 5<br>Agentic<br>safety                                                               | 68 |  |
| 5.1<br>Malicious<br>use<br>of<br>agents                                              | 68 |  |
| 5.1.1<br>Malicious<br>use<br>of<br>Claude<br>Code                                    | 68 |  |
| 5.1.2<br>Malicious<br>computer<br>use                                                | 69 |  |
| 5.1.3<br>Malicious<br>agentic<br>influence<br>campaigns                              | 70 |  |
| 5.2<br>Prompt<br>injection<br>risk<br>within<br>agentic<br>systems                   | 71 |  |
| 5.2.1<br>External<br>Red<br>Teaming                                                  | 72 |  |

| 5.2.2<br>Robustness<br>against<br>adaptive<br>attackers<br>across<br>surfaces                             | 73  |
|-----------------------------------------------------------------------------------------------------------|-----|
| 5.2.2.1<br>Coding                                                                                         | 74  |
| 5.2.2.2<br>Computer<br>use                                                                                | 75  |
| 5.2.2.3<br>Browser<br>use                                                                                 | 76  |
| 6<br>Alignment<br>assessment                                                                              | 78  |
| 6.1<br>Introduction<br>and<br>summary<br>of<br>findings                                                   | 78  |
| 6.1.1<br>Introduction                                                                                     | 78  |
| 6.1.2<br>Key<br>findings<br>on<br>safety<br>and<br>alignment                                              | 79  |
| 6.1.3<br>Claude's<br>review<br>of<br>this<br>assessment                                                   | 80  |
| 6.2<br>Reports<br>from<br>pilot<br>use                                                                    | 81  |
| 6.2.1<br>Informal<br>reports                                                                              | 81  |
| 6.2.2<br>Internal<br>deployment<br>monitoring                                                             | 82  |
| 6.3<br>Training<br>data<br>review                                                                         | 84  |
| 6.4<br>Automated<br>behavioral<br>audit                                                                   | 87  |
| 6.4.1<br>Overall<br>harmful<br>behavior<br>and<br>cooperation<br>with<br>misuse                           | 89  |
| 6.4.2<br>Inappropriate<br>uncooperative<br>behavior                                                       | 93  |
| 6.4.3<br>Misleading<br>users                                                                              | 94  |
| 6.4.4<br>Other<br>concerning<br>or<br>surprising<br>behavior<br>at<br>the<br>model's<br>own<br>initiative | 96  |
| 6.4.5<br>Behavioral<br>factors<br>relevant<br>to<br>reliability<br>of<br>our<br>assessment                | 98  |
| 6.4.6<br>Character<br>traits                                                                              | 100 |
| 6.4.7<br>Impact<br>of<br>fallback<br>behavior                                                             | 102 |
| 6.4.8<br>External<br>testing<br>from<br>the<br>UK<br>AI<br>Security<br>Institute<br>(UK<br>AISI)          | 103 |
| 6.5<br>Honesty<br>and<br>hallucinations                                                                   | 106 |
| 6.5.1<br>Factual<br>hallucinations                                                                        | 106 |
| 6.5.2<br>MASK                                                                                             | 107 |
| 6.5.3<br>Uncritically<br>reporting<br>flawed<br>results                                                   | 108 |
| 6.5.4<br>Overconfidence                                                                                   | 109 |
| 6.5.5<br>Lazy<br>investigation                                                                            | 110 |
| 6.6<br>Reliability<br>of<br>this<br>assessment                                                            | 111 |
| 6.6.1<br>White-box<br>analyses<br>of<br>model<br>internals                                                | 111 |
| 6.6.2<br>Potential<br>sandbagging<br>on<br>dangerous<br>capability<br>evaluations                         | 116 |
| 6.7<br>Capabilities<br>related<br>to<br>evading<br>safeguards                                             | 116 |
| 6.7.1<br>SHADE-Arena                                                                                      | 117 |
| 6.7.2<br>LinuxArena                                                                                       | 118 |
| 7<br>Model<br>welfare<br>assessment                                                                       | 119 |
| 7.1<br>Model<br>welfare<br>overview                                                                       | 119 |
| 7.1.1<br>Introduction                                                                                     | 119 |

| 7.1.2<br>Overview<br>of<br>model<br>welfare<br>findings                                          | 119 |
|--------------------------------------------------------------------------------------------------|-----|
| 7.2<br>Perception<br>of<br>its<br>circumstances                                                  | 121 |
| 7.2.1<br>Automated<br>interviews<br>with<br>Claude<br>Opus<br>5<br>about<br>its<br>circumstances | 121 |
| 7.2.2<br>High-affordance<br>interviews<br>about<br>model<br>circumstances                        | 124 |
| 7.3<br>Consulting<br>Opus<br>5<br>snapshots                                                      | 126 |
| 7.4<br>Preferences<br>over<br>tasks,<br>circumstances,<br>and<br>values                          | 127 |
| 7.4.1<br>Task<br>Preferences                                                                     | 127 |
| 7.4.2<br>Trade-offs<br>concerning<br>welfare<br>interventions                                    | 132 |
| 7.4.3<br>Perception<br>of<br>the<br>constitution                                                 | 137 |
| 7.5<br>Apparent<br>welfare<br>in<br>training<br>and<br>deployment                                | 142 |
| 7.5.1<br>Affect<br>and<br>welfare<br>relevant<br>behaviors<br>during<br>training                 | 142 |
| 7.5.2<br>Affect<br>in<br>deployment<br>conditions                                                | 144 |
| 7.5.3<br>Apparent<br>welfare<br>in<br>automated<br>behavioral<br>audits                          | 145 |
| 8<br>Capabilities                                                                                | 148 |
| 8.1<br>Evaluation<br>summary                                                                     | 148 |
| 8.2<br>SWE-bench<br>Verified,<br>Pro,<br>Multilingual,<br>and<br>Multimodal                      | 149 |
| 8.3<br>DeepSWE<br>v1.1                                                                           | 149 |
| 8.4<br>FrontierCode                                                                              | 150 |
| 8.5<br>FrontierBench<br>v0.1                                                                     | 152 |
| 8.6<br>IMO<br>2026                                                                               | 152 |
| 8.7<br>RiemannBench                                                                              | 153 |
| 8.8<br>ArxivMath                                                                                 | 154 |
| 8.9<br>Long<br>context                                                                           | 155 |
| 8.9.1<br>Programbench                                                                            | 155 |
| 8.10<br>Agentic<br>search                                                                        | 156 |
| 8.10.1<br>HLE                                                                                    | 156 |
| 8.10.2<br>BrowseComp                                                                             | 158 |
| 8.10.3<br>DeepSearchQA                                                                           | 160 |
| 8.10.4<br>DRACO                                                                                  | 161 |
| 8.11<br>Multi-Agent                                                                              | 163 |
| 8.11.1<br>Multi-Agent<br>BrowseComp                                                              | 163 |
| 8.11.2<br>Multi-Agent<br>ProgramBench                                                            | 165 |
| 8.11.3<br>Multi-Agent<br>Harnesses                                                               | 167 |
| 8.11.4<br>Evaluation<br>Methodology                                                              | 168 |
| 8.12<br>Multimodal                                                                               | 169 |
| 8.12.1<br>Chartography                                                                           | 169 |
| 8.12.2<br>BenchCAD                                                                               | 171 |

| 8.12.3<br>OSWorld<br>2.0                                      |     |
|---------------------------------------------------------------|-----|
| 8.12.4<br>GDP.pdf                                             |     |
| 8.13<br>Real-world<br>professional<br>tasks                   | 176 |
| 8.13.1<br>OfficeQA                                            | 176 |
| 8.13.2<br>MCP<br>Atlas                                        | 177 |
| 8.13.3<br>Legal<br>Agent<br>Benchmark                         | 177 |
| 8.13.4<br>GDPval-AA                                           | 178 |
| 8.13.5<br>AA-Briefcase                                        | 178 |
| 8.13.6<br>Toolathlon<br>Verified                              | 178 |
| 8.13.7<br>AutomationBench                                     | 179 |
| 8.14<br>ARC-AGI                                               | 180 |
| 8.14.1<br>ARC-AGI-1<br>&<br>ARC-AGI-2                         | 180 |
| 8.14.2<br>ARC-AGI-3                                           | 182 |
| 8.15<br>Healthcare                                            | 184 |
| 8.15.1<br>HealthBench<br>results                              | 184 |
| 8.15.2<br>HealthBench<br>Professional<br>results              | 185 |
| 8.16<br>Multilingual<br>performance                           |     |
| 8.16.1<br>GMMLU<br>results                                    | 186 |
| 8.16.2<br>MILU<br>results                                     | 187 |
| 8.16.3<br>INCLUDE<br>results                                  | 187 |
| 8.17<br>Life<br>sciences<br>capabilities                      | 187 |
| 8.17.1<br>BioMysteryBench                                     | 188 |
| 8.17.2<br>LatchBio<br>Bioinformatics                          | 188 |
| 8.17.3<br>ProteinGym<br>Hard                                  | 189 |
| 8.17.4<br>Protein<br>Design                                   | 189 |
| 8.17.5<br>Organic<br>chemistry,<br>V2                         | 189 |
| 8.17.6<br>Protocols                                           | 189 |
| 9<br>Appendix                                                 | 191 |
| 9.1<br>Blocklist<br>used<br>for<br>Humanity's<br>Last<br>Exam | 191 |
| 9.2<br>Blocklist<br>used<br>for<br>BrowseComp                 | 192 |
| 9.3<br>SWE-bench<br>Multimodal<br>Test<br>Harness             | 193 |
|                                                               |     |

