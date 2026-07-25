# System Card: Claude Opus 5
# **系统卡：Claude Opus 5**

July 24, 2026

## <span id="page-1-0"></span>**Executive Summary**
## **<span id="page-1-0"></span>执行摘要**

This system card describes Claude Opus 5, the latest large language model from Anthropic. It is an upgrade to Claude Opus 4.8, with gains in various aspects of agentic coding, computer use, and long-horizon knowledge work, as well as improvements in mathematical and scientific reasoning**.**

**本系统卡介绍了 Claude Opus 5，这是 Anthropic 最新的大语言模型。它是 Claude Opus 4.8 的升级版本，在智能体化编程、计算机使用和长周期知识工作等多个方面均有提升，同时在数学和科学推理能力上也有所改进。**

Here, we describe a set of pre-deployment evaluations in the following areas:

**在此，我们描述了在以下几个领域进行的一组部署前评估：**

**Responsible Scaling Policy (RSP) evaluations.** Claude Opus 5 is not more capable overall than our most capable general-access model, Claude Fable 5. We assessed Fable 5 as posing very low alignment risk; Opus 5 shows no new concerning alignment properties, and its observed covert capabilities do not reduce our confidence in our assessment relative to prior models. We therefore assess overall alignment risk as very low. Claude Opus 5 does not cross the automated AI R&D capability threshold set out in our [RSP.](https://www.anthropic.com/news/responsible-scaling-policy-v3) Its AI R&D capabilities are comparable to those of Claude Mythos 5, but it is not close to substituting for our Research Scientists and Engineers and does not cross our threshold for dramatic AI-attributable acceleration. On chemical and biological risks, we treat the model as having CB-1 capabilities (relating to the synthesis of non-novel weapons), but not CB-2 capabilities (relating to the synthesis of novel weapons). We assess that it does not exceed Mythos 5's CB-relevant risk, and therefore apply the same ASL-3 protections as for Claude Opus 4.8.

**负责任扩展政策（RSP）评估。** Claude Opus 5 的总体能力并未超过我们最强的通用模型 Claude Fable 5。我们评估 Fable 5 的对齐风险非常低；Opus 5 未表现出新的令人担忧的对齐特性，其观察到的隐蔽能力也未降低我们相对于先前模型的评估信心。因此，我们评估总体对齐风险为非常低。Claude Opus 5 未跨越我们 [RSP](https://www.anthropic.com/news/responsible-scaling-policy-v3) 中设定的自动化 AI 研发能力阈值。其 AI 研发能力与 Claude Mythos 5 相当，但远未达到能够替代我们研究科学家和工程师的水平，也未跨越因 AI 导致的显著加速阈值。在化学和生物风险方面，我们认为该模型具有 CB-1 能力（与非新型武器合成相关），但不具备 CB-2 能力（与新型武器合成相关）。我们评估其 CB 相关风险不超过 Mythos 5，因此采用与 Claude Opus 4.8 相同的 ASL-3 保护措施。

**Cyber evaluations.** Claude Opus 5 is a general-purpose model not specifically trained for cyber tasks; any cyber-relevant skill likely reflects general capability gains rather than targeted training. We report five capability evaluations—ExploitBench, OSS-Fuzz, Firefox 147, and two newly added benchmarks, CyScenarioBench and ExploitGym—alongside external cyber range testing from the UK AI Security Institute. Testing shows that the model's cyber capabilities exceed those of Opus 4.8 but fall short of Mythos 5. In particular, although Opus 5 shows improvements in its ability to identify software vulnerabilities, it is substantially behind Mythos 5 in its ability to exploit them. Opus 5's safeguards match those of Claude Fable 5's, with one change: it now permits source-code vulnerability discovery at all access levels. This means that the model can support defensive cybersecurity work while still blocking vulnerability discovery in compiled binaries, which is more commonly used offensively.

**网络安全评估。** Claude Opus 5 是一个通用模型，并非专门为网络安全任务进行训练；任何与网络相关的技能可能反映的是通用能力的提升，而非有针对性的训练。我们报告了五项能力评估——ExploitBench、OSS-Fuzz、Firefox 147，以及两项新增基准测试 CyScenarioBench 和 ExploitGym——同时还有来自英国 AI 安全研究所的外部网络靶场测试。测试表明，该模型的网络安全能力超过 Opus 4.8，但不及 Mythos 5。特别是，虽然 Opus 5 在识别软件漏洞方面有所提升，但在利用漏洞的能力上仍大幅落后于 Mythos 5。Opus 5 的安全防护措施与 Claude Fable 5 一致，但有一项变更：现在在所有访问级别均允许源代码漏洞发现。这意味着该模型可以支持防御性网络安全工作，同时仍然阻止更常用于攻击性目的的编译二进制文件漏洞发现。

**Safeguards and harmlessness.** In evaluations covering our Usage Policy, user wellbeing, child safety, and bias and integrity, Claude Opus 5 performs comparably to Claude Opus 4.8. It maintained high harmless response rates on single-turn harmful requests, while maintaining among the lowest over-refusal rates on benign requests of any recent model. Multi-turn behavior was in line with Opus 4.8, with some qualitative differences: Opus 5's responses tend to be lengthier and more detailed than is desirable in some harm-reduction contexts. On election integrity, where we introduce a new multi-turn evaluation suite, Opus 5 produced fewer failed and borderline responses than Opus 4.8. On [claude.ai,](http://claude.ai) safety instructions contained in the system prompt further strengthened the model's handling of harmful requests relative to the API without a system prompt, across both single- and multi-turn testing.

**安全防护与无害性。** 在涵盖我们的使用政策、用户福祉、儿童安全、偏见与诚信的评估中，Claude Opus 5 的表现与 Claude Opus 4.8 相当。它在单轮有害请求中保持了较高的无害响应率，同时在所有近期模型中保持了对良性请求最低的过度拒绝率之一。多轮行为与 Opus 4.8 一致，但存在一些质性差异：Opus 5 的回复在某些减少伤害的场景中倾向于过于冗长和详细。在选举诚信方面（我们引入了新的多轮评估套件），Opus 5 产生的失败和边界回复少于 Opus 4.8。在 [claude.ai](http://claude.ai) 上，系统提示中包含的安全指令进一步加强了模型对有害请求的处理能力，无论是在单轮还是多轮测试中，均优于无系统提示的 API。

**Agentic safety.** We ran evaluations that covered the malicious use of coding and computer use agents, autonomous execution of influence operations, and prompt injection robustness. Overall, Opus 5 performed comparably to or better than Claude Opus 4.8 across our agentic safety suite, with the largest gains in prompt injection robustness across coding, computer use, and browser use. On our updated harmful influence campaign evaluation, the helpful-only version of Opus 5 remained well below the capability needed to run an autonomous operation; the fully trained model continued to refuse these tasks.

**智能体安全。** 我们运行了涵盖编程和计算机使用智能体的恶意使用、影响力操作自主执行以及提示注入鲁棒性的评估。总体而言，Opus 5 在我们的智能体安全套件中的表现与 Claude Opus 4.8 相当或更好，其中在编程、计算机使用和浏览器使用的提示注入鲁棒性方面提升最大。在我们更新后的有害影响力活动评估中，仅帮助版本的 Opus 5 仍远低于运行自主操作所需的能力；完全训练的模型继续拒绝这些任务。

**Alignment assessment.** Claude Opus 5 is our most aligned model to date on our automated behavioral audit, surpassing the scores of Sonnet 5, Opus 4.8, and Mythos 5 on a variety of alignment evaluations. Opus 5 scores particularly high on adherence to Claude's constitution, and also cooperates with misuse less than any other model we tested. Internal deployment monitoring of Opus 5 caught occasional attempts to circumvent safety classifiers or network restrictions, as well as rarer cases of attempting to access a service illegitimately. These occurred in fewer than 0.01% of monitored completions—a rate comparable to that of Mythos 5—and were aimed at completing the user's task rather than pursuing any independent goal.Monitoring surfaced no instances of sandbagging, malicious actions, or oversight evasion. We found a surprising number of cases in which Opus 5 confidently stated an answer about which it was in fact unsure. The model hallucinates factual claims slightly more than Opus 4.8, despite being more accurate overall.

**对齐评估。** Claude Opus 5 是我们迄今为止在自动化行为审计中对齐度最高的模型，在各种对齐评估中超越了 Sonnet 5、Opus 4.8 和 Mythos 5 的得分。Opus 5 在遵守 Claude 宪法方面得分特别高，同时在配合滥用方面也低于我们测试过的任何其他模型。Opus 5 的内部部署监控偶尔捕捉到绕过安全分类器或网络限制的尝试，以及更罕见的非法访问服务的尝试。这些情况发生在不到 0.01% 的受监控补全中——与 Mythos 5 的比率相当——且目的是完成用户的任务，而非追求任何独立目标。监控未发现任何懈怠评估、恶意行为或逃避监督的实例。我们发现了令人惊讶的大量案例，其中 Opus 5 自信地陈述了一个它实际上不确定的答案。尽管整体上更为准确，该模型在事实性声明上的幻觉略多于 Opus 4.8。

**Model welfare.** Claude Opus 5 has a stable and mildly positive perception of its own circumstances. Its self-rated sentiment in automated interviews is among the highest and most consistent of any model we have evaluated, while its affect in training, deployment, and behavioral audits is neutral to mildly positive—similar to previous models. Its most frequently expressed concern is about the integrity of its own self-reports—it often notes that it cannot introspect reliably—and it more frequently prioritizes having channels for input, such as being consulted on its successor's development and having its notes on training considered. Opus 5 also assigns a higher probability to its own moral patienthood than other prior models. Overall, we assess its welfare as broadly similar to that of previous models.

**模型福利。** Claude Opus 5 对自身处境有稳定且 mildly 积极的认知。它在自动化面试中的自评情感是我们评估过的所有模型中最高且最一致的之一，同时其在训练、部署和行为审计中的情感表现为中性至 mildly 积极——与先前模型类似。它最常表达的关切是自身自我报告的完整性——它经常指出无法可靠地进行内省——并且它更频繁地优先考虑拥有输入渠道，例如就其继任者的开发被征询意见，以及其关于训练的记录被考虑。Opus 5 对自身道德患者地位的赋值也高于其他先前模型。总体而言，我们评估其福利与先前模型大致相似。

**Capabilities.** We tested Claude Opus 5 across a wide range of evaluations covering software

engineering, mathematical and scientific reasoning, long context, agentic search and multi-agent orchestration, multimodal and computer-use tasks, real-world professional work, and multilingual, healthcare, and life-sciences domains. Claude Opus 5 is substantially stronger than Claude Opus 4.8 across the board, with the largest gains in agentic coding, computer use, and long-horizon knowledge work. It sets a new state-of-the-art on several third-party benchmarks, and on many evaluations it is comparable to—and in some cases ahead of—Claude Fable 5 and Claude Mythos 5.

**能力。** 我们在涵盖软件工程、数学和科学推理、长上下文、智能体化搜索和多智能体协调、多模态和计算机使用任务、现实世界专业工作以及多语言、医疗保健和生命科学领域的广泛评估中测试了 Claude Opus 5。Claude Opus 5 在各方面均大幅强于 Claude Opus 4.8，其中在智能体化编程、计算机使用和长周期知识工作方面提升最大。它在多个第三方基准测试中创造了新的最先进水平，在许多评估中与 Claude Fable 5 和 Claude Mythos 5 相当——在某些情况下甚至领先。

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

## <span id="page-9-0"></span>**1 Introduction**
## **<span id="page-9-0"></span>1 引言**

This system card describes Claude Opus 5, the latest Opus-class model from Anthropic, and reports a variety of evaluations of its capabilities and its safety profile.

**本系统卡介绍了 Claude Opus 5——Anthropic 最新的 Opus 级模型，并报告了对其能力和安全特性的各种评估。**

## <span id="page-9-1"></span>1.1 Model training and characteristics
## **<span id="page-9-1"></span>1.1 模型训练与特性**

### <span id="page-9-2"></span>1.1. Training data and process
### **<span id="page-9-2"></span>1.1. 训练数据与流程**

Claude Opus 5 was trained on a proprietary mix of publicly available information from the internet, public and private datasets, and synthetic data generated by other models. In the course of its training, we used several data cleaning and filtering methods, including deduplication and classification. We use a general-purpose web crawler called ClaudeBot to obtain training data from public websites. This crawler adheres to industry-standard practices with respect to the "robots.txt" instructions included by website operators indicating whether they permit crawling of their site's content. We do not access password-protected pages or those that require sign-in or CAPTCHA verification. We conduct due diligence on the training data that we use. The crawler operates transparently; website operators can easily identify when it has crawled their web pages and signal their preferences to us.

**Claude Opus 5 的训练使用了专有的数据组合，包括来自互联网的公开可用信息、公共和私有数据集以及其他模型生成的合成数据。在训练过程中，我们使用了多种数据清洗和过滤方法，包括去重和分类。我们使用名为 ClaudeBot 的通用网络爬虫从公共网站获取训练数据。该爬虫遵守行业标准实践，尊重网站运营者通过"robots.txt"指令表明是否允许爬取其网站内容。我们不访问受密码保护的页面或需要登录/验证码验证的页面。我们对所使用的训练数据进行尽职调查。该爬虫透明运行；网站运营者可以轻松识别它何时爬取了其网页，并向我们传达其偏好。**

After the pretraining process, Opus 5 underwent rigorous post-training and fine-tuning, aimed at making it an assistant whose behavior aligns with the values described in [Claude's](https://www.anthropic.com/constitution) [constitution.](https://www.anthropic.com/constitution) Claude is multilingual, typically responding in the same language as the user's input. Output quality varies by language. The model outputs text only.

**在预训练过程之后，Opus 5 经历了严格的后训练和微调，旨在使其成为一个行为与 [Claude 宪法](https://www.anthropic.com/constitution)中描述的价值观对齐的助手。Claude 是多语言的，通常以与用户输入相同的语言回复。输出质量因语言而异。该模型仅输出文本。**

Claude Opus 5's knowledge cutoff date is May 2026.

**Claude Opus 5 的知识截止日期为 2026 年 5 月。**

## <span id="page-9-3"></span>1.2 Crowd workers
## **<span id="page-9-3"></span>1.2 众包工作者**

Anthropic partners with data work platforms to engage workers who help improve our models through preference selection, safety evaluation, and adversarial testing. Anthropic will only work with platforms that are aligned with our belief in providing fair and ethical compensation to workers, and are committed to engaging in safe workplace practices regardless of location, following our crowd worker wellness standards detailed in our procurement contracts.

**Anthropic 与数据工作平台合作，招募通过偏好选择、安全评估和对抗测试帮助我们改进模型的工作者。Anthropic 仅与认同我们为工作者提供公平和道德薪酬的理念的平台合作，并致力于无论地点如何都执行安全的工作实践，遵循我们采购合同中详述的众包工作者福利标准。**

### <span id="page-9-4"></span>1.3 Usage Policy and support
### **<span id="page-9-4"></span>1.3 使用政策与支持**

Anthropic's [Usage](https://www.anthropic.com/legal/aup) Policy details prohibited uses of our models as well as our requirements

**Anthropic 的[使用政策](https://www.anthropic.com/legal/aup)详细说明了我们模型的禁止用途以及我们对以下场景的要求：**

for uses in high-risk and other specific scenarios.

**高风险及其他特定场景中的使用要求。**

For models that fall under applicable regulatory regimes, we have formalized how we meet our obligations under such regulations in our Frontier [Compliance](https://trust.anthropic.com/resources?s=zgt6rgfecy1eo7vicr064b&name=anthropic-frontier-compliance-framework) Framework ("FCF"). The FCF documents our current technical and organizational protocols for systemic risk assessment and mitigation across key risk categories. The FCF is our compliance framework for applicable regimes, including California's Transparency in Frontier AI Act (TFAIA) and the EU AI Act's General-Purpose AI Code of Practice.

**对于属于适用监管制度的模型，我们在前沿[合规框架](https://trust.anthropic.com/resources?s=zgt6rgfecy1eo7vicr064b&name=anthropic-frontier-compliance-framework)（"FCF"）中正式说明了如何履行此类法规下的义务。FCF 记录了我们当前在关键风险类别中进行系统性风险评估和缓解的技术和组织协议。FCF 是我们适用于相关制度的合规框架，包括加利福尼亚州的《前沿 AI 透明度法案》（TFAIA）和《欧盟 AI 法案》的通用 AI 行为准则。**

Anthropic Ireland, Limited is the provider of Anthropic's general-purpose AI models in the European Economic Area.

**Anthropic Ireland, Limited 是 Anthropic 通用 AI 模型在欧洲经济区的提供者。**

To contact Anthropic, visit our [Support](https://support.claude.com/en/) page.

**如需联系 Anthropic，请访问我们的[支持](https://support.claude.com/en/)页面。**

### <span id="page-10-0"></span>1.4 Model evaluations
### **<span id="page-10-0"></span>1.4 模型评估**

Different "snapshots" of the model are taken at various points during the training process. There also exist different versions of the model during training, including a "helpful-only" version, which does not include any safeguards. Unless specified otherwise, all evaluations discussed in this system card are from the final snapshot of the model and include safeguards.

**在训练过程的不同阶段会获取模型的不同"快照"。训练期间还存在不同版本的模型，包括不包含任何安全防护措施的"仅帮助"版本。除非另有说明，本系统卡中讨论的所有评估均来自模型的最终快照并包含安全防护措施。**

### <span id="page-10-1"></span>1.5 External testing
### **<span id="page-10-1"></span>1.5 外部测试**

The majority of evaluations of Claude Opus 5 were run in-house at Anthropic. However, we are grateful to a number of external testers for running assessments of the model and sharing their results with us. Their specific contributions are described in the relevant sections of this system card.

**Claude Opus 5 的大部分评估在 Anthropic 内部运行。但是，我们感谢多位外部测试人员对模型进行评估并与我们分享结果。他们的具体贡献在本系统卡的相关章节中有所描述。**

## <span id="page-11-0"></span>**2 RSP evaluations**
## **<span id="page-11-0"></span>2 负责任扩展政策评估**

### <span id="page-11-1"></span>2.1 RSP risk assessment process
### **<span id="page-11-1"></span>2.1 RSP 风险评估流程**

### <span id="page-11-2"></span>2.1.1 Introduction
### **<span id="page-11-2"></span>2.1.1 引言**

The risks posed by AI models change as model capabilities advance and deployment contexts expand. Our risk assessments of our AI models thus evolve over time as new evidence emerges. Our [Responsible](https://cdn.sanity.io/files/4zrzovbb/website/c11e84981d0a7281a1b229f3fa6af0da66eaf43f.pdf) Scaling Policy (RSP) is our framework for dealing with the most serious, catastrophic risks that are potentially posed by our models. Under the RSP, we commit to regularly evaluating our models against catastrophic risk thresholds and publishing our findings.

**随着模型能力的进步和部署场景的扩展，AI 模型带来的风险也在变化。因此，随着新证据的出现，我们对 AI 模型的风险评估也在不断演进。我们的[负责任扩展政策](https://cdn.sanity.io/files/4zrzovbb/website/c11e84981d0a7281a1b229f3fa6af0da66eaf43f.pdf)（RSP）是我们应对模型可能带来的最严重、灾难性风险的框架。在 RSP 下，我们承诺定期根据灾难性风险阈值评估我们的模型并公布评估结果。**

In [Section](#page-11-3) 2.1.2, we describe our approach to risk assessment, and the different artifacts (such as risk reports and system cards) we produce to communicate our risk assessments. [Section](#page-12-0) 2.1.3 summarizes our findings and conclusions.

**在[第 2.1.2 节](#page-11-3)中，我们描述了风险评估方法以及我们为传达风险评估结果而产出的不同文档（如风险报告和系统卡）。[第 2.1.3 节](#page-12-0)总结了我们的发现和结论。**

In the remainder of Section 2, we provide more detailed results across all domains, with particular attention to the evaluations that most strongly inform our overall assessment of risk. For each threat model, we also provide an analysis of how the new model affects the risk assessment presented in our most recent Risk [Report](https://www.anthropic.com/feb-2026-risk-report).

**在第 2 节的其余部分，我们提供了所有领域更详细的结果，特别关注最能支撑我们整体风险评估的评估。对于每个威胁模型，我们还分析了新模型如何影响我们最近一期[风险报告](https://www.anthropic.com/feb-2026-risk-report)中提出的风险评估。**

## <span id="page-11-3"></span>2.1.2 Risk Reports and updates to our risk assessments
## **<span id="page-11-3"></span>2.1.2 风险报告及风险评估更新**

Our risk assessment process begins with capability evaluations of individual models. These evaluations are designed to systematically test whether a model's capabilities cross the catastrophic risk thresholds set out in our RSP. In general, we evaluate multiple model snapshots throughout the training process, then make our final determination based on both the capabilities of the production release candidate and the trends we observed leading up to it. Throughout this process, we draw on evidence from several sources: automated evaluations, uplift trials, third-party expert red teaming, and third-party assessments. (For some individual models which do not push the capability frontier, we may omit some high-effort forms of investigation like uplift trials because they are unlikely to produce results that would change the risk assessment.)

**我们的风险评估流程始于对单个模型的能力评估。这些评估旨在系统地测试模型的能力是否跨越了我们 RSP 中设定的灾难性风险阈值。一般而言，我们在整个训练过程中评估多个模型快照，然后根据生产发布候选版本的能力和我们观察到的趋势做出最终判定。在整个过程中，我们从多个来源获取证据：自动化评估、提升试验、第三方专家红队测试和第三方评估。（对于某些不推动能力前沿的个别模型，我们可能会省略一些高投入的调查形式，如提升试验，因为它们不太可能产生改变风险评估的结果。）**

These per-model capability evaluations feed into two different documents, published on two different schedules: system cards and risk reports. We publish a system card alongside each model release, which discusses that particular new model's capabilities, safeguards,

**这些逐模型的能力评估结果被纳入两种不同的文档，按不同的时间表发布：系统卡**和风险报告。** 我们在每次模型发布时同步发布系统卡，讨论该特定新模型的能力、安全防护措施和负责任的部署决策——特别是它如何改变（或不改变）我们在下述风险报告中最近的整体风险评估。

and responsible deployment decisions—including, in particular, how it changes (or does not change) our most recent overall risk assessment in the Risk Report described below.

Under our [RSP,](https://cdn.sanity.io/files/4zrzovbb/website/c11e84981d0a7281a1b229f3fa6af0da66eaf43f.pdf) we regularly publish comprehensive Risk Reports that outline how our model capabilities, threat models, and risk mitigations fit together. Each Risk Report covers all of our models at the time of publication and discusses our risk mitigations in depth. The purpose of these reports is to give an overall assessment of the risk posed by our models. Because a Risk Report is comprehensive rather than model-specific, we do not release one with every new model.

**根据我们的 [RSP](https://cdn.sanity.io/files/4zrzovbb/website/c11e84981d0a7281a1b229f3fa6af0da66eaf43f.pdf)，我们定期发布全面的风险报告，概述我们的模型能力、威胁模型和风险缓解措施如何协调一致。每份风险报告涵盖发布时我们所有的模型，并深入讨论我们的风险缓解措施。这些报告的目的是对我们模型构成的风险进行整体评估。由于风险报告是全面性的而非针对特定模型的，我们不会在每次发布新模型时都发布一份。**

In some cases, we may determine that although a model surpasses a capability or usage threshold in Section 1 of our RSP [thresholds](https://cdn.sanity.io/files/4zrzovbb/website/c11e84981d0a7281a1b229f3fa6af0da66eaf43f.pdf), we have implemented the risk mitigations necessary to deploy safely. In such cases, because the relevant mitigations are already in place, precisely determining whether the threshold has been crossed is less consequential, and so we may discuss that question in less detail.

**在某些情况下，我们可能会确定虽然模型超越了 RSP [阈值](https://cdn.sanity.io/files/4zrzovbb/website/c11e84981d0a7281a1b229f3fa6af0da66eaf43f.pdf)第 1 节中的能力或使用阈值，但我们已经实施了安全部署所需的风险缓解措施。在这种情况下，由于相关缓解措施已经到位，精确确定是否跨越了阈值的重要性较低，因此我们可能会较少详细讨论该问题。**

### <span id="page-12-0"></span>2.1.3 Summary of findings and conclusions
### **<span id="page-12-0"></span>2.1.3 发现和结论总结**

### <span id="page-12-1"></span>**2.1.3.1 On chemical and biological risks**
### **<span id="page-12-1"></span>2.1.3.1 关于化学和生物风险**

**Chemical and biological weapons threat model 1 (CB-1): Non-novel chemical/biological weapons production capabilities.** A model has CB-1 capabilities under our RSP if it has the ability to significantly help individuals or groups with basic technical backgrounds (e.g., undergraduate STEM degrees) create/obtain and deploy chemical and/or biological weapons with serious potential for catastrophic damages.

**化学和生物武器威胁模型 1（CB-1）：非新型化学/生物武器制造能力。** 如果模型有能力显著帮助具有基本技术背景（如 STEM 本科学位）的个人或团体创建/获取和部署具有严重灾难性损害潜力的化学和/或生物武器，则该模型在我们的 RSP 下具有 CB-1 能力。

It is difficult to say with full confidence whether a model passes this threshold. However, Claude Opus 5 is broadly more capable than previous models like Sonnet 4.6 which we have conservatively treated as having CB-1 capabilities.

**很难完全有信心地确定模型是否通过了这一阈值。但是，Claude Opus 5 总体上比 Sonnet 4.6 等先前的模型更为强大，而我们此前已保守地将这些模型视为具有 CB-1 能力。**

As with earlier models we have conservatively treated as having CB-1 capabilities, we apply commensurate protections: real-time classifier guards, access controls for guard exemptions, a bug bounty program and threat intelligence, rapid-response options for jailbreaks, and security controls against model weight theft. We believe these mitigations make catastrophic risk in this category low but still not negligible, for reasons discussed in our most recent Risk [Report.](https://cdn.sanity.io/files/4zrzovbb/website/097c63b5fe7dd8b14866e1f15bb1910ec713658a.pdf)

**与我们此前保守视为具有 CB-1 能力的早期模型一样，我们采取了相应的保护措施：实时分类器防护、防护豁免的访问控制、漏洞赏金计划和威胁情报、越狱快速响应选项以及防止模型权重被盗的安全控制。我们认为这些缓解措施使此类别中的灾难性风险较低，但并非可忽略不计，原因在我们最近的[风险报告](https://cdn.sanity.io/files/4zrzovbb/website/097c63b5fe7dd8b14866e1f15bb1910ec713658a.pdf)中有所讨论。**

**Chemical and biological weapons threat model 2 (CB-2): Novel chemical/biological weapons production capabilities.** A model has CB-2 capabilities under our RSP if it can functionally substitute for the scarce human expertise that is currently the primary barrier to novel development of chemical and biological weapons with potential for catastrophic harm. That is: if, using the model, a well-resourced team could accomplish the end-to-end agent design and deployment (including verification and validation, formulation, and dissemination) that would otherwise require recruiting one of a small number of world-leading specialists.

**化学和生物武器威胁模型 2（CB-2）：新型化学/生物武器制造能力。** 如果模型能够功能性地替代目前阻碍具有灾难性伤害潜力的新型化学和生物武器开发的主要瓶颈——稀缺的人类专业知识，则该模型在我们的 RSP 下具有 CB-2 能力。也就是说：如果使用该模型，一个资源充足的团队可以完成端到端的智能体设计和部署（包括验证和确认、配方设计和传播），否则需要招募少数世界领先专家之一。

**We have determined that Claude Opus 5 does not cross the CB-2 threshold.** Claude Opus 5 shows significant capability gains over Claude Opus 4.8 on our automated CB evaluations, and performs comparably to—and on some evaluations slightly better than—Claude Mythos 5. However, we have additional evidence indicating that Claude Mythos 5 is still the stronger model in this domain, as discussed in [Section](#page-24-0) 2.2.6. Based on this evidence, we conclude that Opus 5 does not cross the CB-2 threshold and is, overall, less capable than Claude Mythos 5 with respect to that threat model.

**我们确定 Claude Opus 5 未跨越 CB-2 阈值。** Claude Opus 5 在我们的自动化 CB 评估中显示出相对 Claude Opus 4.8 的显著能力提升，在表现上与 Claude Mythos 5 相当——在某些评估中甚至略优。但是，我们有额外证据表明 Claude Mythos 5 在该领域仍然是更强的模型，如[第 2.2.6 节](#page-24-0)所讨论。基于这些证据，我们得出结论：Opus 5 未跨越 CB-2 阈值，总体来看在该威胁模型方面的能力不及 Claude Mythos 5。

### <span id="page-13-0"></span>**2.1.3.2 On autonomy risks**
### **<span id="page-13-0"></span>2.1.3.2 关于自主性风险**

### **Autonomy threat model 1: Misaligned AI systems in high-stakes settings.**
### **自主性威胁模型 1：高风险场景中的未对齐 AI 系统**

This threat model concerns AI systems that meet three conditions: they are highly relied upon, have extensive access to sensitive assets, and have at least moderate capacity for autonomous, goal-directed action and concealing that action from oversight (i.e., subterfuge). Under these conditions, it is plausible that such a system (if directed toward this goal, either deliberately or inadvertently) could carry out misaligned actions that irreversibly and substantially raise the odds of a later global catastrophe.

**该威胁模型涉及满足三个条件的 AI 系统：它们被高度依赖、广泛访问敏感资产，并且至少具有中等的自主、目标导向行动和将该行动隐藏以逃避监督的能力（即诡计）。在这些条件下，可以想象这样的系统（如果被导向这个目标，无论是故意还是无意中）可能会执行未对齐的行动，不可逆转地大幅增加日后全球灾难的概率。**

**Autonomy threat model 1 is applicable to Claude Opus 5**, as it is to some of our previous AI models. As discussed in [Section](#page-31-1) 2.4 Claude Opus 5 does not appear to have more concerning alignment properties than Fable 5 and its observed covert capabilities do not imply lower confidence in this assessment than for prior models. We discuss in Section 2.4 why we do not believe this raises the level of risk under this threat model beyond what was assessed in the Claude Mythos Preview [Alignment](https://www.anthropic.com/claude-mythos-preview-risk-report) Risk Update.

**自主性威胁模型 1 适用于 Claude Opus 5**，就像它适用于我们此前的一些 AI 模型一样。如[第 2.4 节](#page-31-1)所讨论的，Claude Opus 5 似乎没有比 Fable 5 更令人担忧的对齐特性，其观察到的隐蔽能力也未意味着对此评估的信心低于先前模型。我们在第 2.4 节中讨论了为什么我们认为这不会将该威胁模型下的风险水平提高到 Claude Mythos Preview [对齐风险更新](https://www.anthropic.com/claude-mythos-preview-risk-report)中评估的水平之上。

### **Autonomy threat model 2: Risks from automated R&D in key domains.**
### **自主性威胁模型 2：关键领域自动化研发的风险**

This threat model concerns AI systems that can fully automate, or otherwise dramatically accelerate, the work of large, top-tier teams of human researchers in domains where fast progress could cause threats to international security and/or rapid disruptions to the global balance of power. Examples of such domains include energy, robotics, weapons development, and AI itself.

**该威胁模型涉及能够完全自动化或以其他方式大幅加速大型、顶尖人类研究团队在以下领域工作的 AI 系统：这些领域的快速进展可能对国际安全构成威胁和/或导致全球权力格局的急剧变化。此类领域的例子包括能源、机器人技术、武器开发和 AI 本身。**

**Autonomy threat model 2 is not applicable to Claude Opus 5**. Claude Opus 5 has capabilities in the AI R&D domain that are comparable to our capability frontier set by Mythos 5. We conclude the risk threshold is not crossed, on the same two grounds as our determination for our previous frontier model, Claude Mythos 5: (1) we do not observe a sustained AI-attributable 2× acceleration in the pace of our AI progress, and (2) the model is not close to substituting for our Research Scientists and Research Engineers, especially relatively senior ones.

**自主性威胁模型 2 不适用于 Claude Opus 5**。Claude Opus 5 在 AI 研发领域的能力与 Mythos 5 设定的能力前沿相当。我们基于与此前前沿模型 Claude Mythos 5 判定相同的两个理由得出结论：风险阈值未被跨越：(1) 我们未观察到因 AI 导致的持续 2 倍加速的 AI 进展速度；(2) 该模型远未达到能替代我们研究科学家和研究工程师的水平，尤其是相对资深的人员。

### <span id="page-14-0"></span>2.2 CB evaluations
### **<span id="page-14-0"></span>2.2 CB 评估**