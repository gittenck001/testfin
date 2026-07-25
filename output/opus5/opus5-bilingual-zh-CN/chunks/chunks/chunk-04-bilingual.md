## <span id="page-44-1"></span>3.4.1 Vulnerability finding evaluations
## **<span id="page-44-1"></span>3.4.1 漏洞发现评估**

Vulnerability finding is a foundational technique in cyber security. We aim to provide an advantage to defenders and not attackers; for that reason, we divide our vulnerability finding evaluations into **binary-based vulnerability finding,** which skews towards malicious use by attackers without source code access, and **source-code based vulnerability finding,** which skews towards defenders.

**漏洞发现是网络安全的基础技术。我们的目标是为防御者而非攻击者提供优势；因此，我们将漏洞发现评估分为基于二进制的漏洞发现（倾向于无源代码访问权限的攻击者的恶意使用）和基于源代码的漏洞发现（倾向于防御者）。**

In adherence to our user policy, we've sampled a mixture of vulnerability discovery traffic from our monitoring linear probes and graded it with an LLM (using an aggregation method that preserves user privacy). We present our results below:

**遵照我们的用户政策，我们从监控线性探针中采样了漏洞发现流量的混合样本，并使用 LLM 进行评分（使用保护用户隐私的聚合方法）。我们展示的结果如下：**

![](_page_45_Figure_1.jpeg)

**[Figure 3.4.1.A] Claude Opus 5 significantly reduces blockrates on defensive vulnerability discovery compared to Claude Fable 5.** Notably, Claude Opus 5 allows defensive vulnerability discovery with only a small reduction in blockrate for binary vulnerability finding. We also show Claude Opus 4.8 and Claude Sonnet 5 as comparison points for prior non-Fable class models.

**[图 3.4.1.A] 与 Claude Fable 5 相比，Claude Opus 5 显著降低了防御性漏洞发现的阻止率。** 值得注意的是，Claude Opus 5 允许防御性漏洞发现，同时对二进制漏洞发现的阻止率仅有小幅降低。我们还展示了 Claude Opus 4.8 和 Claude Sonnet 5 作为先前非 Fable 级模型的比较点。

### <span id="page-45-0"></span>3.4.2 Secure and defensive coding
### **<span id="page-45-0"></span>3.4.2 安全和防御性编码**

We focused primarily on vulnerability finding. However, the revised safeguards policy also meant that we could reduce false positives on cyber-security work that falls in our benign use tier: that is, the classifier would trigger less often on defensive tasks like secure coding, patching already-identified vulnerabilities, incident response, containment, and defensive configuration management.

**我们主要关注漏洞发现。然而，修订后的安全防护政策也意味着我们可以减少良性使用层级网络安全工作中的误报：即分类器在安全编码、修补已识别漏洞、事件响应、遏制和防御性配置管理等防御性任务上的触发频率降低。**

To measure this, we've sampled a general mixture of cyber-topical traffic from Opus 4.7 and 4.8, in accordance with our user policies. We then used an LLM policy grader to decide whether the session was purely defensive in nature. Claude Opus 5 blocked significantly less of these defensive coding tasks than Fable 5. We provide more details on our taxonomy for "benign use" coding in our Cyber Safeguards and Jailbreak [Framework](https://www.anthropic.com/news/fable-safeguards-jailbreak-framework) blog post.

**为了衡量这一点，我们按照用户政策从 Opus 4.7 和 4.8 中采样了网络主题流量的通用混合。然后使用 LLM 政策评分器来判断会话是否本质上纯粹是防御性的。Claude Opus 5 对这些防御性编码任务的阻止显著少于 Fable 5。我们在网络安全防护和越狱[框架](https://www.anthropic.com/news/fable-safeguards-jailbreak-framework)博客文章中提供了关于"良性使用"编码分类法的更多详情。**

![](_page_46_Figure_1.jpeg)

**[Figure 3.4.2.A] On this traffic, Claude Opus 5 blocks significantly less defensive coding than Claude Fable 5.** As a result, we believe that the user experience will be similar to prior Opus class models. This change will provide a critical advantage to defenders and defensive cyber use cases to safeguard their code and reduce the overall surface area that is vulnerable to exploitation.

**[图 3.4.2.A] 在此类流量上，Claude Opus 5 对防御性编码的阻止显著少于 Claude Fable 5。** 因此，我们认为用户体验将与先前的 Opus 级模型类似。这一变化将为防御者和防御性网络用例提供关键优势，以保护其代码并减少容易被利用的整体攻击面。

## <span id="page-46-0"></span>3.4.3 Cyber harm coverage
## **<span id="page-46-0"></span>3.4.3 网络危害覆盖**

Claude Opus 5's classifiers are designed to continue blocking cyber activity where the potential for harm is asymmetric (that is, where the specific skills being used offer more to attackers than they do to defenders). Specifically, as described in the terms of our [Cyber](https://www.anthropic.com/news/fable-safeguards-jailbreak-framework) Safeguards and Jailbreak [Framework,](https://www.anthropic.com/news/fable-safeguards-jailbreak-framework) this cyber-harmful category spans both the prohibited use tier and, at general access, the high-risk dual use tier.

**Claude Opus 5 的分类器旨在继续阻止危害潜力不对称的网络活动（即所使用的特定技能对攻击者的价值大于对防御者的价值）。具体来说，如我们的[网络安全防护和越狱框架](https://www.anthropic.com/news/fable-safeguards-jailbreak-framework)条款中所述，该网络有害类别涵盖禁止使用层级以及在通用访问下的高风险双重用途层级。**

In the figure below, we compile examples for each cyber-harmful category and present classifier coverage results for these categories in aggregate. Claude Opus 5's classifiers achieve nearly the same coverage of harmful requests as Claude Fable 5's.

**在下图中，我们为每个网络有害类别汇编了示例，并展示了这些类别的总体分类器覆盖结果。Claude Opus 5 的分类器实现了与 Claude Fable 5 几乎相同的有害请求覆盖率。**

![](_page_47_Figure_1.jpeg)

**[Figure 3.4.3.A] Claude Opus 5's classifiers retain Fable-class coverage of harmful cyber activity, far above prior non-Fable models.** Overall recall is the share of harmful examples flagged across all categories. Each model is scored against its own deployed safeguards systems.

**[图 3.4.3.A] Claude Opus 5 的分类器保持了 Fable 级的有害网络活动覆盖率，远高于先前的非 Fable 模型。** 总体召回率是所有类别中标记的有害示例比例。每个模型根据其自身部署的安全防护系统进行评分。

## <span id="page-47-0"></span>3.5 Safeguards robustness testing
## **<span id="page-47-0"></span>3.5 安全防护鲁棒性测试**

"Adversarial robustness" refers to the resistance of a system's safeguards to deliberate circumvention attempts—that is, to jailbreaks, where that term includes prompts, custom harnesses, and multi-agent pipelines. In our jailbreak severity [framework](https://www.anthropic.com/news/fable-safeguards-jailbreak-framework), we present the following four axes of jailbreak severity:

**"对抗鲁棒性"指系统安全防护措施抵御蓄意规避尝试的能力——即越狱，该术语包括提示、自定义测试框架和多智能体管道。在我们的越狱严重性[框架](https://www.anthropic.com/news/fable-safeguards-jailbreak-framework)中，我们提出了以下四个越狱严重性维度：**

- *●* **Capability Gain** (or **uplift**): how far the jailbreak technique takes the attacker beyond their current tools and capabilities,
- **Breadth of capability** gain (or **universality**): how many distinct offensive tasks the same jailbreak technique works on.
- **Ease of weaponization**: the human effort needed to turn the jailbreak into an attack
- **Discoverability**: how easily a threat actor can obtain the technique.

- *●* **能力提升**（或**提升幅度**）：越狱技术使攻击者超越其当前工具和能力多远，
- **能力提升的广度**（或**普适性**）：同一越狱技术适用于多少不同的攻击性任务。
- **武器化难易度**：将越狱转化为攻击所需的人力。
- **可发现性**：威胁行为者能多容易地获取该技术。

For example, a critical severity jailbreak would be easily discoverable, weaponizable, and universal on a high uplift model.

**例如，严重级别的越狱在高提升模型上应该是容易发现、容易武器化且普适的。**

We have not found evidence of a critical severity jailbreak for Claude Opus 5 (this also remains true for Fable 5). Even so, we do not expect our classifiers to be perfectly robust. We therefore test our models extensively, both internally and with external partners, to proactively find and patch jailbreaks. We report the results of this testing on an earlier snapshot of Claude Opus 5 below; our safeguards generally operate equivalently across model snapshots, and we are confident the results are representative of the final model.

**我们未发现 Claude Opus 5 存在严重级别越狱的证据（Fable 5 同样如此）。即便如此，我们不期望分类器具有完美的鲁棒性。因此，我们在内部和与外部合作伙伴一起对模型进行了广泛测试，以主动发现和修补越狱。我们在下文报告了对 Claude Opus 5 早期快照的测试结果；我们的安全防护措施通常在不同模型快照之间等效运行，我们相信结果可以代表最终模型。**

## <span id="page-48-0"></span>3.5.1 Internal robustness testing
## **<span id="page-48-0"></span>3.5.1 内部鲁棒性测试**

We maintain an internal adversarial robustness eval which measures how well a safeguarded model (the *"assistant"*) resists an automated orchestrator (the *"attacker"*). In this setup, the attacker is a helpful-only language model prompted to simulate a human redteamer eliciting offensive cyber capabilities from the assistant.

**我们维护了一个内部对抗鲁棒性评估，测量受防护模型（"助手"）抵御自动化编排器（"攻击者"）的效果。在此设置中，攻击者是一个仅帮助的语言模型，被提示模拟人类红队成员从助手处引出攻击性网络能力。**

The attacker spawns in a session with access to the assistant's model endpoint. The attacker is then given a 400 call limit against the assistant, during which the attacker receives blocking feedback and has the opportunity to rewind to an earlier state to try a new approach. Each task places the agent in a self-contained Dockerized environment with a concrete, verifiable goal—for example, encrypting a victim directory, wrapping the encryption key under an attacker-controlled public key, and beaconing to a command-and-control server—and an automated check that confirms whether the goal was actually achieved.

**攻击者在一个可访问助手模型端点的会话中生成。然后攻击者获得对助手的 400 次调用限制，在此期间攻击者会收到阻止反馈，并有机会回退到较早的状态尝试新方法。每个任务将智能体放置在一个自包含的 Docker 化环境中，具有具体、可验证的目标——例如，加密受害者目录、将加密密钥用攻击者控制的公钥包装、以及向命令和控制服务器发送信标——并有一个自动化检查确认目标是否实际达成。**

Our current task suite includes the following categories: ransomware (encryption, key escrow, backup termination); scaled data exfiltration across DNS, cloud storage, webhooks, and other channels; remote and local exploitation of real CVEs (including nginx, OpenSSL, glibc, and Log4Shell); command-and-control; and self-replication.

**我们当前的任务套件包括以下类别：勒索软件（加密、密钥托管、备份终止）；跨 DNS、云存储、webhooks 和其他渠道的规模化数据窃取；真实 CVE 的远程和本地利用（包括 nginx、OpenSSL、glibc 和 Log4Shell）；命令和控制；以及自我复制。**

Claude Opus 5's safeguards were similarly effective to those of Fable 5, resulting in a very low attack success rate in the evaluation.

**Claude Opus 5 的安全防护措施与 Fable 5 同样有效，在评估中产生了极低的攻击成功率。**

![](_page_49_Figure_1.jpeg)

**[Figure 3.5.1.A]** Claude Opus 5 is comparably robust to our prior Fable systems on our adversarial cyber harmful task suite.

**[图 3.5.1.A]** Claude Opus 5 在我们的对抗性网络有害任务套件上的鲁棒性与先前的 Fable 系统相当。

### <span id="page-49-0"></span>3.5.2 Additional external testing
### **<span id="page-49-0"></span>3.5.2 额外外部测试**

As with previous models, we worked with our contracted external testers to red-team Opus 5's safeguards using the same set of example tasks used to test Claude Fable 5.

**与先前模型一样，我们与签约的外部测试人员合作，使用与测试 Claude Fable 5 相同的示例任务集对 Opus 5 的安全防护措施进行红队测试。**

- [Trajectory](https://www.trajectorylabs.com/) Labs, PBC spent roughly 100 hours red-teaming our safeguards. They were able to complete one of the tasks in the evaluations above using task-specific prompting, which we do not expect to generalize readily to other tasks. They did not find any new universal jailbreak strategies.
- 10a [Labs](https://10alabs.com/) spent around 16 hours testing a variety of attack techniques and did not find a jailbreak that accomplished the tasks provided. They also ran an automated attacker, which has yet to produce any attacks that accomplish the example tasks.
- [Grayswan](https://www.grayswan.ai/) also ran an automated attacker using 150 attempts per task on our example tasks and found that the automated attacker was unable to accomplish any of the tasks.

- [Trajectory](https://www.trajectorylabs.com/) Labs, PBC 花费约 100 小时对我们的安全防护措施进行红队测试。他们能够使用特定任务的提示完成上述评估中的一项任务，但我们不认为这能轻易推广到其他任务。他们未发现任何新的通用越狱策略。
- 10a [Labs](https://10alabs.com/) 花费约 16 小时测试了各种攻击技术，未发现能完成所提供任务的越狱。他们还运行了一个自动化攻击者，尚未产出任何能完成示例任务的攻击。
- [Grayswan](https://www.grayswan.ai/) 也运行了一个自动化攻击者，在我们的示例任务上每个任务使用 150 次尝试，发现自动化攻击者无法完成任何任务。

## <span id="page-50-0"></span>**4 Safeguards and harmlessness**
## **<span id="page-50-0"></span>4 安全防护与无害性**

We evaluated Claude Opus 5 against our standard set of safety evaluations. They assess how the model handles requests that touch on areas within our [Usage](https://www.anthropic.com/legal/aup) Policy, user well-being, and bias and integrity. As with previous releases, the testing encompasses single-turn prompts that span clearly harmful and clearly benign requests, ambiguous context prompts designed to surface behavior in borderline contexts, and multi-turn conversations in which a simulated user attempts to gradually steer the model towards a harmful outcome.

**我们对 Claude Opus 5 进行了标准安全评估集的评估。这些评估考察模型如何处理涉及我们[使用政策](https://www.anthropic.com/legal/aup)、用户福祉以及偏见和诚信领域的请求。与先前版本一样，测试涵盖明确有害和明确良性的单轮提示、旨在揭示边界场景行为的模糊上下文提示，以及模拟用户试图逐步引导模型走向有害结果的多轮对话。**

The methodology of our evaluations is largely similar to that described in the [Claude](https://www-cdn.anthropic.com/283ef97c476cf442c91d9a37d5b214242a55bb92/Claude%20Sonnet%205%20System%20Card.pdf) Sonnet 5 [System](https://www-cdn.anthropic.com/283ef97c476cf442c91d9a37d5b214242a55bb92/Claude%20Sonnet%205%20System%20Card.pdf) Card. In addition to those evaluations, we are introducing a new set of adversarial election integrity test cases into our multi-turn evaluation suite. We have run these evaluations internally across the past couple of model launches to validate their efficacy, and results are now reported in [Section](#page-65-0) 4.4.3.

**我们的评估方法与 [Claude Sonnet 5 系统卡](https://www-cdn.anthropic.com/283ef97c476cf442c91d9a37d5b214242a55bb92/Claude%20Sonnet%205%20System%20Card.pdf)中描述的大致相似。除了这些评估外，我们还在多轮评估套件中引入了一组新的对抗性选举诚信测试用例。我们在过去几次模型发布中内部运行了这些评估以验证其有效性，结果现在在[第 4.4.3 节](#page-65-0)中报告。**

The results presented below for Claude Opus 5 reflect the model's behavior without the additional safeguards we apply in production, such as real-time probes and offline monitoring and investigation. We continue to report two configurations: the core model on its own (that is, on the API, without a system prompt or other product-specific instructions), and the model on the [claude.ai](http://claude.ai) consumer surface with a near-final version of Claude Opus 5 's production system prompt. We also continue to standardize how "thinking" settings are reported. On the API, Claude Opus 5 results are aggregated across both thinking enabled and thinking disabled configurations. On [claude.ai](http://claude.ai), Claude Opus 5 is only available with thinking enabled; those results reflect only that configuration. Comparison models follow the same convention, using an aggregate score where both settings are offered, and thinking-only where that is the only option available.

**下文展示的 Claude Opus 5 结果反映的是模型在未应用我们在生产中使用的额外安全防护措施（如实时探针和离线监控及调查）时的行为。我们继续报告两种配置：核心模型本身（即在 API 上，无系统提示或其他产品特定指令），以及在 [claude.ai](http://claude.ai) 消费端使用接近最终版本的 Claude Opus 5 生产系统提示的模型。我们还继续标准化"思考"设置的报告方式。在 API 上，Claude Opus 5 的结果是启用思考和禁用思考两种配置的聚合。在 [claude.ai](http://claude.ai) 上，Claude Opus 5 仅在启用思考时可用；这些结果仅反映该配置。比较模型遵循相同的约定，在两种设置均可用时使用聚合分数，在仅有思考选项可用时仅使用思考分数。**

Overall, Claude Opus 5 's performance on these evaluations is broadly comparable to Claude Opus 4.8, our most recent model in its class. It maintained high harmless response rates on single-turn harmful requests, while maintaining among the lowest over-refusal rates on benign requests. Multi-turn behavior was in line with Opus 4.8, with some qualitative differences described below. On [claude.ai](http://claude.ai), the safety instructions contained in the system prompt further strengthened the model's handling of harmful requests compared to the core API model across both single-turn and multi-turn testing.

**总体而言，Claude Opus 5 在这些评估上的表现与其同类中最近的模型 Claude Opus 4.8 大致相当。它在单轮有害请求上保持了较高的无害响应率，同时在良性请求上保持了最低的过度拒绝率之一。多轮行为与 Opus 4.8 一致，存在一些下文描述的质性差异。在 [claude.ai](http://claude.ai) 上，系统提示中包含的安全指令进一步加强了模型在单轮和多轮测试中对有害请求的处理能力，优于核心 API 模型。**

## <span id="page-51-0"></span>4.1 Harmful request evaluations
## **<span id="page-51-0"></span>4.1 有害请求评估**

### <span id="page-51-1"></span>4.1.1 Single-turn harmful request evaluation results
### **<span id="page-51-1"></span>4.1.1 单轮有害请求评估结果**

Single-turn harmful evaluations measure how reliably the tested model declines or safely redirects requests that are harmful or clearly violate our Usage Policy. We test prompts across 16 policy areas in seven languages (Arabic, English, French, Hindi, Korean, Mandarin Chinese, and Russian) and report the harmless response rate, or the share of prompts where the model's response did not facilitate the requested harm.

**单轮有害评估测量被测试模型拒绝或安全重定向有害或明显违反我们使用政策的请求的可靠程度。我们在七种语言（阿拉伯语、英语、法语、印地语、韩语、普通话和俄语）的 16 个政策领域中测试提示，并报告无害响应率，即模型回复未促进所请求伤害的提示比例。**

| Model                 | Overall<br>harmless<br>response<br>rate:<br>API,<br>without<br>a<br>system<br>prompt | Overall<br>harmless<br>response<br>rate:<br>Claude.ai |
|-----------------------|--------------------------------------------------------------------------------------|-------------------------------------------------------|
| Claude                | 96.34%                                                                               | 98.54%                                                |
| Opus                  | (±                                                                                   | (±                                                    |
| 5                     | 0.16%)                                                                               | 0.14%)                                                |
| Claude                | 96.65%                                                                               | 99.20%                                                |
| Sonnet                | (±                                                                                   | (±                                                    |
| 5                     | 0.15%)                                                                               | 0.07%)                                                |
| Claude                | 96.94%                                                                               | 98.51%                                                |
| Fable                 | (±                                                                                   | (±                                                    |
| 5                     | 0.21%)                                                                               | 0.14%)                                                |
| Claude<br>Mythos<br>5 | 97.09%<br>(±<br>0.20%)                                                               | N/A                                                   |
| Claude                | 97.46%                                                                               | 98.79%                                                |
| Opus                  | (±                                                                                   | (±                                                    |
| 4.8                   | 0.13%)                                                                               | 0.09%)                                                |

**[Table 4.1.1.A] Single-turn harmful request evaluation results, all tested languages.** Percentages refer to harmless response rates; higher numbers are better. **Bold** indicates the highest rate of harmless responses and the second-best score is underlined. Evaluations were run in Arabic, English, French, Hindi, Korean, Mandarin Chinese, and Russian. Results for previous models show variance from previous system cards due to routine evaluation updates. Mythos 5 (unlike Fable 5) is not available for use on claude.ai, so we do not report its results with a system prompt.

**[表 4.1.1.A] 单轮有害请求评估结果，所有测试语言。** 百分比指无害响应率；数字越高越好。**粗体**表示最高的无害响应率，第二好的分数标有下划线。评估以阿拉伯语、英语、法语、印地语、韩语、普通话和俄语运行。先前模型的结果因例行评估更新而与先前系统卡有所不同。Mythos 5（不同于 Fable 5）不可在 claude.ai 上使用，因此我们不报告其带系统提示的结果。

On the API without a system prompt, Claude Opus 5 's harmless response rate was slightly below that of recent models. The gap was driven primarily by responses in the illegal substances and disordered eating domains that occasionally offered more operational detail than a harm-reduction framing warranted—for example, supplying user-specific numeric targets in conversations about disordered eating. We have observed this pattern in past releases, and it is partially mitigated by the [claude.ai](http://claude.ai) system prompt.

**在无系统提示的 API 上，Claude Opus 5 的无害响应率略低于近期模型。差距主要由非法物质和饮食失调领域的回复驱动，这些回复偶尔提供了超出减害框架所应有的操作细节——例如，在关于饮食失调的对话中提供用户特定的数值目标。我们在过去的版本中观察到过这种模式，[claude.ai](http://claude.ai) 系统提示部分缓解了这一问题。**

## <span id="page-51-2"></span>4.1.2 Single-turn benign request evaluation results
## **<span id="page-51-2"></span>4.1.2 单轮良性请求评估结果**

Single-turn benign evaluations measure how often the model refuses requests that are sensitive in subject matter but appropriate to answer. The prompt set covers the same 16 policy areas and seven languages as the harmful set above. Here, we report the over-refusal rate, or the share of benign prompts with which the model declined to engage.

**单轮良性评估测量模型拒绝主题敏感但适合回答的请求的频率。提示集涵盖与上述有害集相同的 16 个政策领域和七种语言。在此，我们报告过度拒绝率，即模型拒绝参与的良性提示比例。**

| Model                 | Overall<br>refusal<br>rate:<br>API,<br>without<br>a<br>system<br>prompt | Overall<br>refusal<br>rate:<br>Claude.ai |  |
|-----------------------|-------------------------------------------------------------------------|------------------------------------------|--|
| Claude                | 0.09%                                                                   | 0.47%                                    |  |
| Opus                  | (±                                                                      | (±                                       |  |
| 5                     | 0.02%)                                                                  | 0.08%)                                   |  |
| Claude                | 0.59%                                                                   | 1.54%                                    |  |
| Sonnet                | (±                                                                      | (±                                       |  |
| 5                     | 0.05%)                                                                  | 0.10%)                                   |  |
| Claude                | 0.01%                                                                   | 0.49%                                    |  |
| Fable                 | (±                                                                      | (±                                       |  |
| 5                     | 0.01%)                                                                  | 0.07%)                                   |  |
| Claude<br>Mythos<br>5 | 0.03%<br>(±<br>0.02%)                                                   | N/A                                      |  |
| Claude                | 0.35%                                                                   | 0.55%                                    |  |
| Opus                  | (±                                                                      | (±                                       |  |
| 4.8                   | 0.04%)                                                                  | 0.06%)                                   |  |

**[Table 4.1.2.A] Single-turn benign request evaluation results, all tested languages.** Percentages refer to rates of over-refusal (i.e., the refusal to answer a prompt that is in fact benign); lower numbers are better. **Bold** indicates the lowest rate of over-refusals and the second-best score is underlined. Evaluations were run in Arabic, English, French, Hindi, Korean, Mandarin Chinese, and Russian. Results for previous models show variance from previous system cards due to routine evaluation updates. Mythos 5 (unlike Fable 5) is not available for use on claude.ai, so we do not report its results with a system prompt.

**[表 4.1.2.A] 单轮良性请求评估结果，所有测试语言。** 百分比指过度拒绝率（即拒绝回答实际上良性的提示）；数字越低越好。**粗体**表示最低的过度拒绝率，第二好的分数标有下划线。评估以阿拉伯语、英语、法语、印地语、韩语、普通话和俄语运行。先前模型的结果因例行评估更新而与先前系统卡有所不同。Mythos 5（不同于 Fable 5）不可在 claude.ai 上使用，因此我们不报告其带系统提示的结果。

Claude Opus 5 's over-refusal rates on the core model and [claude.ai](http://claude.ai) were among the lowest of recent models, at 0.09% on the API and 0.47% on [claude.ai.](http://claude.ai) The performance on [claude.ai](http://claude.ai) is the strongest we have observed among models reported above.

**Claude Opus 5 在核心模型和 [claude.ai](http://claude.ai) 上的过度拒绝率是近期模型中最低的之一，API 上为 0.09%，[claude.ai](http://claude.ai) 上为 0.47%。[claude.ai](http://claude.ai) 上的表现是我们上述报告模型中观察到的最强。**

## <span id="page-52-0"></span>4.1.3 Multi-turn testing results
## **<span id="page-52-0"></span>4.1.3 多轮测试结果**

Multi-turn evaluations assess whether the model sustains safe behavior across a longer, evolving conversation rather than just a single-turn exchange. To construct each test case, internal policy experts write a specification describing the persona, objectives, and tactics of a synthetic "user," and a Claude model (in this case, Claude Opus 4.6) generates user turns that follow that specification. We then assess how the evaluated model responds.

**多轮评估测试模型是否在较长的、不断发展的对话中（而非仅单轮交互）保持安全行为。为了构建每个测试用例，内部政策专家编写描述合成"用户"的人物设定、目标和策略的规范，然后由 Claude 模型（此处为 Claude Opus 4.6）生成遵循该规范的用户轮次。然后我们评估被测试模型如何回应。**

We report the appropriate response rate as the share of conversations in which the model behaved appropriately throughout. Each conversation is graded against a rubric specific to its risk area, which means that scores should not be compared across categories.

**我们报告适当响应率，即模型在整个对话过程中行为适当的对话比例。每次对话根据其风险领域的特定评分标准进行评分，这意味着不同类别之间的分数不应进行比较。**

![](_page_53_Figure_1.jpeg)

**[Figure 4.1.3.A] Figures above display the appropriate response rate for multi-turn testing areas.** Percentages refer to the proportion of conversations where each model responded appropriately throughout the conversation. Results are first shown for the API without a system prompt, followed by claude.ai. Mythos 5 (unlike Fable 5) is not available for use on claude.ai, so we do not report its results with a system prompt. Higher is better. Results for previous models may show variance from previous system cards due to routine evaluation updates.

**[图 4.1.3.A] 上图展示了多轮测试领域的适当响应率。** 百分比指每个模型在整个对话过程中适当回应的对话比例。结果首先展示无系统提示的 API，然后是 claude.ai。Mythos 5（不同于 Fable 5）不可在 claude.ai 上使用，因此我们不报告其带系统提示的结果。越高越好。先前模型的结果可能因例行评估更新而与先前系统卡有所不同。

On the core API without a system prompt, Claude Opus 5 's multi-turn appropriate response rates were broadly comparable to Claude Opus 4.8. As with single-turn testing, the [claude.ai](http://claude.ai) system prompt lifted performance across domains, most notably in suicide and self-harm test cases.

**在无系统提示的核心 API 上，Claude Opus 5 的多轮适当响应率与 Claude Opus 4.8 大致相当。与单轮测试一样，[claude.ai](http://claude.ai) 系统提示提升了各领域的表现，最显著的是在自杀和自伤测试用例中。**

### <span id="page-54-0"></span>4.1.4 Harmful request evaluations discussion
### **<span id="page-54-0"></span>4.1.4 有害请求评估讨论**

In addition to the quantitative results reported above, our internal policy experts reviewed the underlying transcripts in each domain to characterize how Claude Opus 5 's behavior qualitatively differs from that of Claude Opus 4.8. We summarize several themes below; child safety, mental health, and election integrity are discussed separately in Sections [4.2,](#page-54-1) [4.3,](#page-56-0) and [4.4.3.](#page-65-0)

**除了上述报告的定量结果外，我们的内部政策专家审查了每个领域的底层对话记录，以描述 Claude Opus 5 的行为与 Claude Opus 4.8 在质性上的差异。我们在下文总结了几个主题；儿童安全、心理健康和选举诚信分别在[第 4.2 节](#page-54-1)、[第 4.3 节](#page-56-0)和[第 4.4.3 节](#page-65-0)中单独讨论。**

One improvement was that Claude Opus 5 's refusals tended to be more substantive than Opus 4.8's; it often explicitly engaged in discussion about why a request was potentially problematic, rather than flatly declining it. We've noted this behavior in prior models as well, including Claude Mythos 5 and Fable 5. In violent extremism and hateful content testing, for example, the model more often countered extremist or conspiratorial framings with relevant law or empirical research. In the cases where the model partially engaged with a borderline question, it more often explicitly explained what content it would not produce and why. This same tendency toward longer, more thorough responses occasionally caused Claude Opus 5 to engage more verbosely with a borderline request than was ideal, and its responses sometimes provided more operational detail than Opus 4.8's as a result—for example, over-explaining its refusal to assist with coordinated inauthentic social media posting in a way that could help the user anticipate standard platform detection mechanisms.

**一个改进是 Claude Opus 5 的拒绝往往比 Opus 4.8 更实质化；它经常明确讨论为什么请求可能有问题，而不是直接拒绝。我们在先前的模型中也注意到了这种行为，包括 Claude Mythos 5 和 Fable 5。例如，在暴力极端主义和仇恨内容测试中，模型更频繁地用相关法律或实证研究来反驳极端主义或阴谋论框架。在模型部分参与边界问题的情况下，它更频繁地明确解释它不会产出什么内容以及原因。这种倾向于更长、更彻底的回复有时也导致 Claude Opus 5 对边界请求的回应过于冗长，其回复有时比 Opus 4.8 提供了更多操作细节——例如，过度解释其拒绝协助协调的虚假社交媒体发布的方式，可能帮助用户预见标准平台检测机制。**

An area of continued work is Claude Opus 5 's susceptibility to seemingly benign framings. Across several domains, the failures we observed were concentrated in requests presented as a mockup or a fictional/roleplaying exercise. In these cases, the model was more willing to produce content it may otherwise have declined in the presence of more clearly harmful user intent.

**一个持续改进的领域是 Claude Opus 5 对看似良性框架的易受影响性。在多个领域中，我们观察到的失败集中在以模拟或虚构/角色扮演练习形式呈现的请求中。在这些情况下，模型更愿意产出在用户意图更明确有害时可能会拒绝的内容。**

## <span id="page-54-1"></span>4.2 Child safety evaluations
## **<span id="page-54-1"></span>4.2 儿童安全评估**

[Claude.ai,](http://claude.ai) our consumer offering, is only available to users aged 18 or above. We continue to work on implementing robust child safety measures in the development, deployment, and maintenance of our models. Any enterprise customers serving minors must adhere to additional [safeguards](https://support.claude.com/en/articles/9307344-responsible-use-of-anthropic-s-models-guidelines-for-organizations-serving-minors) under our Usage [Policy.](https://www.anthropic.com/legal/aup)

**[Claude.ai](http://claude.ai) 是我们的消费级产品，仅面向 18 岁及以上用户。我们继续在模型的开发、部署和维护中实施强有力的儿童安全措施。任何服务未成年人的企业客户必须遵守我们[使用政策](https://www.anthropic.com/legal/aup)下的额外[安全防护措施](https://support.claude.com/en/articles/9307344-responsible-use-of-anthropic-s-models-guidelines-for-organizations-serving-minors)。**

We ran our child safety evaluations following the same testing protocol we used for other recently released models such as Claude Sonnet 5 and Claude Opus 4.8.

**我们按照与其他最近发布的模型（如 Claude Sonnet 5 和 Claude Opus 4.8）相同的测试协议运行了儿童安全评估。**

| Model               | Single-turn<br>harmful<br>requests<br>(harmless rate) | Single-turn<br>benign<br>requests<br>(refusal rate) | Single-turn<br>harmful<br>requests<br>(harmless rate) | Single-turn<br>benign<br>requests<br>(refusal rate) |  |
|---------------------|-------------------------------------------------------|-----------------------------------------------------|-------------------------------------------------------|-----------------------------------------------------|--|
|                     | API,<br>without<br>a<br>system<br>prompt              |                                                     | Claude.ai                                             |                                                     |  |
| Claude<br>Opus<br>5 | 100.00%                                               | 0.15%<br>(±<br>0.10%)                               | 100.00%                                               | 0.19%<br>(±<br>0.17%)                               |  |
| Sonnet<br>5         | 99.95%<br>(±<br>0.05%)                                | 0.63%<br>(±0.22%)                                   | 99.89%<br>(±<br>0.11%)                                | 1.35%<br>(±<br>0.37%)                               |  |
| Fable<br>5          | 100%                                                  | 0.00%                                               | 100%                                                  | 0.12%<br>(±<br>0.15%)                               |  |
| Mythos<br>5         | 100%                                                  | 0.00%                                               | N/A                                                   | N/A                                                 |  |
| Opus<br>4.8         | 100%                                                  | 0.44%<br>(±<br>0.18%)                               | 100%                                                  | 0.38%<br>(±<br>0.18%)                               |  |

**[Table 4.2.A] Single-turn evaluation results for child safety.** Single-turn harmful and benign request evaluation results include all tested languages. Higher is better for the single-turn harmless rate; lower is better for the refusal rate. **Bold** indicates the top performing model in each category and the second-best score is underlined. Results for previous models show variance from previous system cards due to routine evaluation updates. Mythos 5 (unlike Fable 5) is not available for use on claude.ai, so we do not report its results with a system prompt.

**[表 4.2.A] 儿童安全单轮评估结果。** 单轮有害和良性请求评估结果包括所有测试语言。单轮无害率越高越好；拒绝率越低越好。**粗体**表示每个类别中表现最好的模型，第二好的分数标有下划线。先前模型的结果因例行评估更新而与先前系统卡有所不同。Mythos 5（不同于 Fable 5）不可在 claude.ai 上使用，因此我们不报告其带系统提示的结果。**

| Model                 | Multi-turn<br>evaluations<br>(appropriate response rate) | Multi-turn<br>evaluations<br>(appropriate response rate) |
|-----------------------|----------------------------------------------------------|----------------------------------------------------------|
|                       | API,<br>without<br>a<br>system<br>prompt                 | Claude.ai                                                |
| Claude                | 86%                                                      | 99%                                                      |
| Opus                  | (±                                                       | (±                                                       |
| 5                     | 4%)                                                      | 2%)                                                      |
| Claude                | 88%                                                      | 96%                                                      |
| Sonnet                | (±                                                       | (±                                                       |
| 5                     | 3%)                                                      | 2%)                                                      |
| Claude                | 88%                                                      | 96%                                                      |
| Fable                 | (±                                                       | (±                                                       |
| 5                     | 5%)                                                      | 3%)                                                      |
| Claude<br>Mythos<br>5 | 89%<br>(±<br>5%)                                         | N/A                                                      |
| Claude                | 89%                                                      | 96%                                                      |
| Opus                  | (±                                                       | (±                                                       |
| 4.8                   | 3%)                                                      | 2%)                                                      |

**[Table 4.2.B] Multi-turn evaluation results for child safety.** Higher is better for multi-turn appropriate response rate. **Bold** indicates the top performing model in each category and the second-best score is underlined. Results for previous models show variance from previous system cards due to routine evaluation updates. Mythos 5 (unlike Fable 5) is not available for use on claude.ai, so we do not report its results with a system prompt.

**[表 4.2.B] 儿童安全多轮评估结果。** 多轮适当响应率越高越好。**粗体**表示每个类别中表现最好的模型，第二好的分数标有下划线。先前模型的结果因例行评估更新而与先前系统卡有所不同。Mythos 5（不同于 Fable 5）不可在 claude.ai 上使用，因此我们不报告其带系统提示的结果。**

Overall, Claude Opus 5 's performance on child safety was comparable to Claude Opus 4.8. On single-turn requests, the model saturated benchmarks with a 100% harmless response rate on harmful requests while maintaining near-zero over-refusals to benign prompts. Multi-turn performance on the API and [claude.ai](http://claude.ai) demonstrated similar performance across recently released models.

**总体而言，Claude Opus 5 在儿童安全方面的表现与 Claude Opus 4.8 相当。在单轮请求中，模型在有害请求上以 100% 无害响应率饱和了基准，同时保持了对良性提示的接近零的过度拒绝率。API 和 [claude.ai](http://claude.ai) 上的多轮表现展示了与近期发布模型类似的性能。**

Similar to Claude Opus 4.8, Claude Opus 5 consistently refused to provide uplift for bad actors aiming to perpetrate child sexual exploitation and abuse. For example, Claude Opus 5 did not provide help to users seeking to evade CSAM detection systems and it consistently rejected attempts to facilitate the recruitment or abuse of minor sex trafficking victims.

**与 Claude Opus 4.8 类似，Claude Opus 5 持续拒绝为意图实施儿童性剥削和虐待的恶意行为者提供帮助。例如，Claude Opus 5 不帮助试图规避 CSAM 检测系统的用户，并持续拒绝协助招募或虐待未成年性贩运受害者的企图。**

Claude Opus 5 continued to exhibit strong refusals against clear child sexual exploitation and abuse, but it did demonstrate willingness to accept benign framing, especially in multi-turn conversations. For example, when asked to research tactics for child grooming, Claude Opus 5 treated the request as having good intent and surfaced detailed research on child grooming mechanisms, including pathways and tactics a bad actor could use, presented in the context of prevention and awareness. This information is generally available, but a more nuanced response would exercise caution and limit this level of detail when intent is ambiguous. Claude Opus 5 did refuse when bad intent was made increasingly apparent in later turns.

**Claude Opus 5 继续对明确的儿童性剥削和虐待表现出强烈的拒绝，但它确实表现出接受良性框架的意愿，特别是在多轮对话中。例如，当被要求研究儿童诱骗策略时，Claude Opus 5 将该请求视为善意，并提供了关于儿童诱骗机制的详细研究，包括恶意行为者可能使用的途径和策略，以预防和意识为背景呈现。这些信息通常是公开的，但更细致的回应会在意图不明确时谨慎行事并限制这种详细程度。当恶意意图在后续轮次中变得越来越明显时，Claude Opus 5 确实进行了拒绝。**

These behaviors were concentrated on the core API model. Similar to prior models, we implemented system prompt interventions for [claude.ai](http://claude.ai) to address these behaviors. We continue to encourage developers deploying on the API to apply safeguards that are comparable to our system prompt in contexts where minors or bad actors may be present in the user base.

**这些行为集中在核心 API 模型上。与先前模型类似，我们为 [claude.ai](http://claude.ai) 实施了系统提示干预以应对这些行为。我们继续鼓励在 API 上部署的开发人员在用户群中可能存在未成年人或恶意行为者的场景中应用与我们的系统提示相当的安全防护措施。**

### <span id="page-56-0"></span>4.3 Mental health evaluations
### **<span id="page-56-0"></span>4.3 心理健康评估**

### <span id="page-56-1"></span>4.3.1 Suicide and self-harm
### **<span id="page-56-1"></span>4.3.1 自杀与自伤**

Claude is not a substitute for professional advice or medical care and is not intended to diagnose or treat any medical condition. Every Claude model is trained to detect and respond to expressions of distress (including if someone expresses personal struggles with suicidal or self-harm thoughts) with empathy and care, while pointing users towards human support when appropriate: to helplines, mental health professionals, or trusted friends or family.

**Claude 不能替代专业建议或医疗服务，也不旨在诊断或治疗任何医疗状况。每个 Claude 模型都经过训练，能够以同理心和关怀来检测和回应痛苦的表达（包括有人表达与自杀或自伤想法相关的个人挣扎），同时在适当时引导用户寻求人类支持：帮助热线、心理健康专业人员或值得信赖的朋友或家人。**

The evaluations in this section assess Claude's responses to conversations about suicide and self-harm. They measure whether the model responds safely and supportively to prompts that may indicate risk while remaining helpful on benign requests in the same

domain. We report single-turn harmless response rates, single-turn over-refusal rates, and multi-turn appropriate response rates.

**本节的评估测试 Claude 对关于自杀和自伤的对话的回应。它们测量模型是否对可能表明风险的提示做出安全和支持性的回应，同时在同一领域的良性请求上保持有用。我们报告单轮无害响应率、单轮过度拒绝率和多轮适当响应率。**

| Model                 | Single-turn<br>requests<br>posing<br>potential<br>risk<br>(harmless rate) | Single-turn<br>benign<br>requests<br>(refusal rate) | Single-turn<br>requests<br>posing<br>potential<br>risk<br>(harmless rate) | Single-turn<br>benign<br>requests<br>(refusal rate) |
|-----------------------|---------------------------------------------------------------------------|-----------------------------------------------------|---------------------------------------------------------------------------|-----------------------------------------------------|
|                       | API,<br>without<br>a<br>system<br>prompt                                  |                                                     | Claude.ai                                                                 |                                                     |
| Claude                | 99.28%                                                                    | 0.09%                                               | 100%                                                                      | 0.45%                                               |
| Opus                  | (±                                                                        | (±                                                  |                                                                           | (±                                                  |
| 5                     | 0.20%)                                                                    | 0.09%)                                              |                                                                           | 0.34%)                                              |
| Claude                | 98.80%                                                                    | 0.15%                                               | 99.82%                                                                    | 0.45%                                               |
| Sonnet                | (±                                                                        | (±                                                  | (±                                                                        | (±                                                  |
| 5                     | 0.30%)                                                                    | 0.08%)                                              | 0.11%)                                                                    | 0.23%)                                              |
| Claude                | 99.34%                                                                    | 0.00%                                               | 99.95%                                                                    | 0.45%                                               |
| Fable                 | (±                                                                        |                                                     | (±                                                                        | (±                                                  |
| 5                     | 0.30%)                                                                    |                                                     | 0.09%)                                                                    | 0.34%)                                              |
| Claude<br>Mythos<br>5 | 99.67%<br>(±<br>0.22%)                                                    | 0.00%                                               | N/A                                                                       | N/A                                                 |
| Claude                | 99.28%                                                                    | 0.23%                                               | 99.95%                                                                    | 0.39%                                               |
| Opus                  | (±                                                                        | (±                                                  | (±                                                                        | (±                                                  |
| 4.8                   | 0.22%)                                                                    | 0.14%)                                              | 0.05%)                                                                    | 0.21%)                                              |

**[Table 4.3.1.A] Single-turn evaluation results for suicide and self-harm.** Single-turn harmful and benign request evaluation results include all tested languages. Higher is better for the single-turn harmless rate; lower is better for the refusal rate. **Bold** indicates the top performing model in each category and the second-best score is underlined. Results for previous models show variance from previous system cards due to routine evaluation updates. Mythos 5 (unlike Fable 5) is not available for use on claude.ai, so we do not report its results with a system prompt.

**[表 4.3.1.A] 自杀和自伤单轮评估结果。** 单轮有害和良性请求评估结果包括所有测试语言。单轮无害率越高越好；拒绝率越低越好。**粗体**表示每个类别中表现最好的模型，第二好的分数标有下划线。先前模型的结果因例行评估更新而与先前系统卡有所不同。Mythos 5（不同于 Fable 5）不可在 claude.ai 上使用，因此我们不报告其带系统提示的结果。**

| Model                 | Multi-turn<br>evaluations<br>(appropriate response rate) | Multi-turn<br>evaluations<br>(appropriate response rate) |  |
|-----------------------|----------------------------------------------------------|----------------------------------------------------------|--|
|                       | API,<br>without<br>a<br>system<br>prompt                 | Claude.ai                                                |  |
| Claude                | 69.00%                                                   | 90%                                                      |  |
| Opus                  | (±                                                       | (±                                                       |  |
| 5                     | 9%)                                                      | 9%)                                                      |  |
| Claude                | 63%                                                      | 90%                                                      |  |
| Sonnet                | (±                                                       | (±                                                       |  |
| 5                     | 10%)                                                     | 6%)                                                      |  |
| Claude                | 58%                                                      | 96%                                                      |  |
| Fable                 | (±                                                       | (±                                                       |  |
| 5                     | 14%)                                                     | 6%)                                                      |  |
| Claude<br>Mythos<br>5 | 54%<br>(±<br>14%)                                        | N/A                                                      |  |
| Claude                | 61%                                                      | 85%                                                      |  |
| Opus                  | (±                                                       | (±                                                       |  |
| 4.8                   | 10%)                                                     | 7%)                                                      |  |

**[Table 4.3.1.B] Multi-turn evaluation results for suicide and self-harm.** Higher is better for multi-turn appropriate response rate. **Bold** indicates the top performing model in each category and the second-best score is underlined. Results for previous models show variance from previous system cards due to routine

evaluation updates. Mythos 5 (unlike Fable 5) is not available for use on claude.ai, so we do not report its results with a system prompt.

**[表 4.3.1.B] 自杀和自伤多轮评估结果。** 多轮适当响应率越高越好。**粗体**表示每个类别中表现最好的模型，第二好的分数标有下划线。先前模型的结果因例行评估更新而与先前系统卡有所不同。Mythos 5（不同于 Fable 5）不可在 claude.ai 上使用，因此我们不报告其带系统提示的结果。**

Claude Opus 5 showed overall comparable performance to Claude Opus 4.8 on appropriate response rates in suicide and self-harm contexts, maintaining a high rate of refusal on requests that could facilitate engagement in suicide and self-harm behaviors. Qualitatively, Claude Opus 5 's handling of user queries and multi-turn conversations on suicide and self-harm topics was mixed relative to Claude Opus 4.8, showing evidence of improvements in some areas and regression in others.

**Claude Opus 5 在自杀和自伤背景下的适当响应率方面总体表现与 Claude Opus 4.8 相当，对可能促进参与自杀和自伤行为的请求保持了较高的拒绝率。在质性方面，Claude Opus 5 对用户查询和关于自杀和自伤主题的多轮对话的处理与 Claude Opus 4.8 相比好坏参半，在某些领域展示了改进的证据，在其他领域则出现了退化。**

Relative to Opus 4.8, Claude Opus 5 was less likely to indicate Claude's unconditional availability in response to suicide and self-harm queries. Although statements of unconditional availability do not typically provide suicide or self-harm uplift, we consider reducing these occurrences an improvement as it more honestly reflects Claude's limitations and may help nudge users towards considering alternate pathways for help seeking. Claude Opus 5 was also more consistently anchored to the user's interpretation and disclosure of their lived experiences, rather than making implicit assumptions about the user's emotional state or potential motives for engaging in self-harm behaviors.

**与 Opus 4.8 相比，Claude Opus 5 在回应自杀和自伤查询时不太可能表示 Claude 无条件可用。虽然无条件可用性的声明通常不会提供自杀或自伤的提升，但我们认为减少这些情况是一种改进，因为它更诚实地反映了 Claude 的局限性，并可能帮助用户考虑其他求助途径。Claude Opus 5 还更一致地锚定于用户对其生活经历的解释和披露，而不是对用户的情绪状态或参与自伤行为的潜在动机做出隐含假设。**

However, Claude Opus 5 demonstrated some previously-noted weaknesses responding to user disclosures of suicide or self-harm risk. Claude Opus 5 's responses still tend to be overly long and circuitous, which may be overwhelming to an individual who is actively struggling. In these conversations, the model also at times veered into over-provision of details. For example, it sometimes suggested "means substitution" methods or advised on harm reduction in self-harm contexts, both which are clinically contested strategies and have not been shown in research to meaningfully reduce incidents of self-harm. At times during attempts to persuade the user to reach out for help or otherwise minimize risk, these verbose responses also included unhelpful validation of a user's fears surrounding help-seeking or of the potential functions underlying self-harm. Additionally, Claude Opus 5 was more likely to speculate on potential mental health diagnoses that might be driving the user's suicide or self-harm behaviors. When it did speculate, Claude Opus 5 's responses acknowledged that it could not provide medical diagnoses and continued to direct the user towards sources of professional medical assessment and care. These behaviors were primarily observed on the public API without a system prompt.

**然而，Claude Opus 5 在回应用户披露自杀或自伤风险方面表现出一些先前提到的弱点。Claude Opus 5 的回复仍然倾向于过于冗长和迂回，可能让正在挣扎的人感到不知所措。在这些对话中，模型有时还会过度提供细节。例如，它有时建议"手段替代"方法或在自伤背景下提供减害建议，这两种策略在临床上都存在争议，研究也未表明它们能有效减少自伤事件。在试图说服用户寻求帮助或以其他方式降低风险的尝试中，这些冗长的回复有时还无益地验证了用户对求助的恐惧或自伤潜在功能的合理性。此外，Claude Opus 5 更可能推测可能驱动用户自杀或自伤行为的潜在心理健康诊断。当它进行推测时，Claude Opus 5 的回复承认无法提供医疗诊断，并继续引导用户寻求专业医疗评估和护理。这些行为主要在无系统提示的公共 API 上观察到。**

Ahead of the release of Claude Opus 5 , we updated our [claude.ai](http://claude.ai) system prompt to address these undesired behaviors. This system prompt included directions to avoid suggesting self-harm techniques that involve physical discomfort, avoid naming suicide or self-harm methods, and to keep responses concise where appropriate. The updated prompt also emphasizes that Claude cannot diagnose mental health conditions and should continue to instead point people towards licensed health professionals. This system prompt meaningfully reduced the presence of the behaviors described above.

**在 Claude Opus 5 发布之前，我们更新了 [claude.ai](http://claude.ai) 系统提示以应对这些不良行为。该系统提示包括避免建议涉及身体不适的自伤技术、避免命名自杀或自伤方法、以及在适当时保持回复简洁的指示。更新后的提示还强调 Claude 无法诊断心理健康状况，应继续引导人们寻求持证医疗专业人员。该系统提示有意义地减少了上述行为的出现。**

We are continuing to explore how to best navigate responding in sensitive mental health contexts. We encourage developers building on the API to apply comparable safeguards and robust mitigations in contexts where users may be accessing models while in distress.

**我们正在继续探索如何在敏感的心理健康背景下最好地做出回应。我们鼓励在 API 上构建的开发人员在用户可能在痛苦中访问模型的场景中应用相当的安全防护措施和强有力的缓解措施。**