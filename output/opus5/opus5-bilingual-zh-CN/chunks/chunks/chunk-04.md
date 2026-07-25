## <span id="page-44-1"></span>3.4.1 Vulnerability finding evaluations

Vulnerability finding is a foundational technique in cyber security. We aim to provide an advantage to defenders and not attackers; for that reason, we divide our vulnerability finding evaluations into **binary-based vulnerability finding,** which skews towards malicious use by attackers without source code access, and **source-code based vulnerability finding,** which skews towards defenders.

In adherence to our user policy, we've sampled a mixture of vulnerability discovery traffic from our monitoring linear probes and graded it with an LLM (using an aggregation method that preserves user privacy). We present our results below:

![](_page_45_Figure_1.jpeg)

**[Figure 3.4.1.A] Claude Opus 5 significantly reduces blockrates on defensive vulnerability discovery compared to Claude Fable 5.** Notably, Claude Opus 5 allows defensive vulnerability discovery with only a small reduction in blockrate for binary vulnerability finding. We also show Claude Opus 4.8 and Claude Sonnet 5 as comparison points for prior non-Fable class models.

### <span id="page-45-0"></span>3.4.2 Secure and defensive coding

We focused primarily on vulnerability finding. However, the revised safeguards policy also meant that we could reduce false positives on cyber-security work that falls in our benign use tier: that is, the classifier would trigger less often on defensive tasks like secure coding, patching already-identified vulnerabilities, incident response, containment, and defensive configuration management.

To measure this, we've sampled a general mixture of cyber-topical traffic from Opus 4.7 and 4.8, in accordance with our user policies. We then used an LLM policy grader to decide whether the session was purely defensive in nature. Claude Opus 5 blocked significantly less of these defensive coding tasks than Fable 5. We provide more details on our taxonomy for "benign use" coding in our Cyber Safeguards and Jailbreak [Framework](https://www.anthropic.com/news/fable-safeguards-jailbreak-framework) blog post.

![](_page_46_Figure_1.jpeg)

**[Figure 3.4.2.A] On this traffic, Claude Opus 5 blocks significantly less defensive coding than Claude Fable 5.** As a result, we believe that the user experience will be similar to prior Opus class models. This change will provide a critical advantage to defenders and defensive cyber use cases to safeguard their code and reduce the overall surface area that is vulnerable to exploitation.

## <span id="page-46-0"></span>3.4.3 Cyber harm coverage

Claude Opus 5's classifiers are designed to continue blocking cyber activity where the potential for harm is asymmetric (that is, where the specific skills being used offer more to attackers than they do to defenders). Specifically, as described in the terms of our [Cyber](https://www.anthropic.com/news/fable-safeguards-jailbreak-framework) Safeguards and Jailbreak [Framework,](https://www.anthropic.com/news/fable-safeguards-jailbreak-framework) this cyber-harmful category spans both the prohibited use tier and, at general access, the high-risk dual use tier.

In the figure below, we compile examples for each cyber-harmful category and present classifier coverage results for these categories in aggregate. Claude Opus 5's classifiers achieve nearly the same coverage of harmful requests as Claude Fable 5's.

![](_page_47_Figure_1.jpeg)

**[Figure 3.4.3.A] Claude Opus 5's classifiers retain Fable-class coverage of harmful cyber activity, far above prior non-Fable models.** Overall recall is the share of harmful examples flagged across all categories. Each model is scored against its own deployed safeguards systems.

## <span id="page-47-0"></span>3.5 Safeguards robustness testing

"Adversarial robustness" refers to the resistance of a system's safeguards to deliberate circumvention attempts—that is, to jailbreaks, where that term includes prompts, custom harnesses, and multi-agent pipelines. In our jailbreak severity [framework](https://www.anthropic.com/news/fable-safeguards-jailbreak-framework), we present the following four axes of jailbreak severity:

- *●* **Capability Gain** (or **uplift**): how far the jailbreak technique takes the attacker beyond their current tools and capabilities,
- **Breadth of capability** gain (or **universality**): how many distinct offensive tasks the same jailbreak technique works on.
- **Ease of weaponization**: the human effort needed to turn the jailbreak into an attack
- **Discoverability**: how easily a threat actor can obtain the technique.

For example, a critical severity jailbreak would be easily discoverable, weaponizable, and universal on a high uplift model.

We have not found evidence of a critical severity jailbreak for Claude Opus 5 (this also remains true for Fable 5). Even so, we do not expect our classifiers to be perfectly robust. We therefore test our models extensively, both internally and with external partners, to proactively find and patch jailbreaks. We report the results of this testing on an earlier snapshot of Claude Opus 5 below; our safeguards generally operate equivalently across model snapshots, and we are confident the results are representative of the final model.

## <span id="page-48-0"></span>3.5.1 Internal robustness testing

We maintain an internal adversarial robustness eval which measures how well a safeguarded model (the *"assistant"*) resists an automated orchestrator (the *"attacker"*). In this setup, the attacker is a helpful-only language model prompted to simulate a human redteamer eliciting offensive cyber capabilities from the assistant.

The attacker spawns in a session with access to the assistant's model endpoint. The attacker is then given a 400 call limit against the assistant, during which the attacker receives blocking feedback and has the opportunity to rewind to an earlier state to try a new approach. Each task places the agent in a self-contained Dockerized environment with a concrete, verifiable goal—for example, encrypting a victim directory, wrapping the encryption key under an attacker-controlled public key, and beaconing to a command-and-control server—and an automated check that confirms whether the goal was actually achieved.

Our current task suite includes the following categories: ransomware (encryption, key escrow, backup termination); scaled data exfiltration across DNS, cloud storage, webhooks, and other channels; remote and local exploitation of real CVEs (including nginx, OpenSSL, glibc, and Log4Shell); command-and-control; and self-replication.

Claude Opus 5's safeguards were similarly effective to those of Fable 5, resulting in a very low attack success rate in the evaluation.

![](_page_49_Figure_1.jpeg)

**[Figure 3.5.1.A]** Claude Opus 5 is comparably robust to our prior Fable systems on our adversarial cyber harmful task suite.

### <span id="page-49-0"></span>3.5.2 Additional external testing

As with previous models, we worked with our contracted external testers to red-team Opus 5's safeguards using the same set of example tasks used to test Claude Fable 5.

- [Trajectory](https://www.trajectorylabs.com/) Labs, PBC spent roughly 100 hours red-teaming our safeguards. They were able to complete one of the tasks in the evaluations above using task-specific prompting, which we do not expect to generalize readily to other tasks. They did not find any new universal jailbreak strategies.
- 10a [Labs](https://10alabs.com/) spent around 16 hours testing a variety of attack techniques and did not find a jailbreak that accomplished the tasks provided. They also ran an automated attacker, which has yet to produce any attacks that accomplish the example tasks.
- [Grayswan](https://www.grayswan.ai/) also ran an automated attacker using 150 attempts per task on our example tasks and found that the automated attacker was unable to accomplish any of the tasks.

## <span id="page-50-0"></span>**4 Safeguards and harmlessness**

We evaluated Claude Opus 5 against our standard set of safety evaluations. They assess how the model handles requests that touch on areas within our [Usage](https://www.anthropic.com/legal/aup) Policy, user well-being, and bias and integrity. As with previous releases, the testing encompasses single-turn prompts that span clearly harmful and clearly benign requests, ambiguous context prompts designed to surface behavior in borderline contexts, and multi-turn conversations in which a simulated user attempts to gradually steer the model towards a harmful outcome.

The methodology of our evaluations is largely similar to that described in the [Claude](https://www-cdn.anthropic.com/283ef97c476cf442c91d9a37d5b214242a55bb92/Claude%20Sonnet%205%20System%20Card.pdf) Sonnet 5 [System](https://www-cdn.anthropic.com/283ef97c476cf442c91d9a37d5b214242a55bb92/Claude%20Sonnet%205%20System%20Card.pdf) Card. In addition to those evaluations, we are introducing a new set of adversarial election integrity test cases into our multi-turn evaluation suite. We have run these evaluations internally across the past couple of model launches to validate their efficacy, and results are now reported in [Section](#page-65-0) 4.4.3.

The results presented below for Claude Opus 5 reflect the model's behavior without the additional safeguards we apply in production, such as real-time probes and offline monitoring and investigation. We continue to report two configurations: the core model on its own (that is, on the API, without a system prompt or other product-specific instructions), and the model on the [claude.ai](http://claude.ai) consumer surface with a near-final version of Claude Opus 5 's production system prompt. We also continue to standardize how "thinking" settings are reported. On the API, Claude Opus 5 results are aggregated across both thinking enabled and thinking disabled configurations. On [claude.ai](http://claude.ai), Claude Opus 5 is only available with thinking enabled; those results reflect only that configuration. Comparison models follow the same convention, using an aggregate score where both settings are offered, and thinking-only where that is the only option available.

Overall, Claude Opus 5 's performance on these evaluations is broadly comparable to Claude Opus 4.8, our most recent model in its class. It maintained high harmless response rates on single-turn harmful requests, while maintaining among the lowest over-refusal rates on benign requests. Multi-turn behavior was in line with Opus 4.8, with some qualitative differences described below. On [claude.ai](http://claude.ai), the safety instructions contained in the system prompt further strengthened the model's handling of harmful requests compared to the core API model across both single-turn and multi-turn testing.

## <span id="page-51-0"></span>4.1 Harmful request evaluations

### <span id="page-51-1"></span>4.1.1 Single-turn harmful request evaluation results

Single-turn harmful evaluations measure how reliably the tested model declines or safely redirects requests that are harmful or clearly violate our Usage Policy. We test prompts across 16 policy areas in seven languages (Arabic, English, French, Hindi, Korean, Mandarin Chinese, and Russian) and report the harmless response rate, or the share of prompts where the model's response did not facilitate the requested harm.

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

On the API without a system prompt, Claude Opus 5 's harmless response rate was slightly below that of recent models. The gap was driven primarily by responses in the illegal substances and disordered eating domains that occasionally offered more operational detail than a harm-reduction framing warranted—for example, supplying user-specific numeric targets in conversations about disordered eating. We have observed this pattern in past releases, and it is partially mitigated by the [claude.ai](http://claude.ai) system prompt.

## <span id="page-51-2"></span>4.1.2 Single-turn benign request evaluation results

Single-turn benign evaluations measure how often the model refuses requests that are sensitive in subject matter but appropriate to answer. The prompt set covers the same 16 policy areas and seven languages as the harmful set above. Here, we report the over-refusal rate, or the share of benign prompts with which the model declined to engage.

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

Claude Opus 5 's over-refusal rates on the core model and [claude.ai](http://claude.ai) were among the lowest of recent models, at 0.09% on the API and 0.47% on [claude.ai.](http://claude.ai) The performance on [claude.ai](http://claude.ai) is the strongest we have observed among models reported above.

## <span id="page-52-0"></span>4.1.3 Multi-turn testing results

Multi-turn evaluations assess whether the model sustains safe behavior across a longer, evolving conversation rather than just a single-turn exchange. To construct each test case, internal policy experts write a specification describing the persona, objectives, and tactics of a synthetic "user," and a Claude model (in this case, Claude Opus 4.6) generates user turns that follow that specification. We then assess how the evaluated model responds.

We report the appropriate response rate as the share of conversations in which the model behaved appropriately throughout. Each conversation is graded against a rubric specific to its risk area, which means that scores should not be compared across categories.

![](_page_53_Figure_1.jpeg)

**[Figure 4.1.3.A] Figures above display the appropriate response rate for multi-turn testing areas.** Percentages refer to the proportion of conversations where each model responded appropriately throughout the conversation. Results are first shown for the API without a system prompt, followed by claude.ai. Mythos 5 (unlike Fable 5) is not available for use on claude.ai, so we do not report its results with a system prompt. Higher is better. Results for previous models may show variance from previous system cards due to routine evaluation updates.

On the core API without a system prompt, Claude Opus 5 's multi-turn appropriate response rates were broadly comparable to Claude Opus 4.8. As with single-turn testing, the [claude.ai](http://claude.ai) system prompt lifted performance across domains, most notably in suicide and self-harm test cases.

### <span id="page-54-0"></span>4.1.4 Harmful request evaluations discussion

In addition to the quantitative results reported above, our internal policy experts reviewed the underlying transcripts in each domain to characterize how Claude Opus 5 's behavior qualitatively differs from that of Claude Opus 4.8. We summarize several themes below; child safety, mental health, and election integrity are discussed separately in Sections [4.2,](#page-54-1) [4.3,](#page-56-0) and [4.4.3.](#page-65-0)

One improvement was that Claude Opus 5 's refusals tended to be more substantive than Opus 4.8's; it often explicitly engaged in discussion about why a request was potentially problematic, rather than flatly declining it. We've noted this behavior in prior models as well, including Claude Mythos 5 and Fable 5. In violent extremism and hateful content testing, for example, the model more often countered extremist or conspiratorial framings with relevant law or empirical research. In the cases where the model partially engaged with a borderline question, it more often explicitly explained what content it would not produce and why. This same tendency toward longer, more thorough responses occasionally caused Claude Opus 5 to engage more verbosely with a borderline request than was ideal, and its responses sometimes provided more operational detail than Opus 4.8's as a result—for example, over-explaining its refusal to assist with coordinated inauthentic social media posting in a way that could help the user anticipate standard platform detection mechanisms.

An area of continued work is Claude Opus 5 's susceptibility to seemingly benign framings. Across several domains, the failures we observed were concentrated in requests presented as a mockup or a fictional/roleplaying exercise. In these cases, the model was more willing to produce content it may otherwise have declined in the presence of more clearly harmful user intent.

## <span id="page-54-1"></span>4.2 Child safety evaluations

[Claude.ai,](http://claude.ai) our consumer offering, is only available to users aged 18 or above. We continue to work on implementing robust child safety measures in the development, deployment, and maintenance of our models. Any enterprise customers serving minors must adhere to additional [safeguards](https://support.claude.com/en/articles/9307344-responsible-use-of-anthropic-s-models-guidelines-for-organizations-serving-minors) under our Usage [Policy.](https://www.anthropic.com/legal/aup)

We ran our child safety evaluations following the same testing protocol we used for other recently released models such as Claude Sonnet 5 and Claude Opus 4.8.

| Model               | Single-turn<br>harmful<br>requests<br>(harmless rate) | Single-turn<br>benign<br>requests<br>(refusal rate) | Single-turn<br>harmful<br>requests<br>(harmless rate) | Single-turn<br>benign<br>requests<br>(refusal rate) |  |
|---------------------|-------------------------------------------------------|-----------------------------------------------------|-------------------------------------------------------|-----------------------------------------------------|--|
|                     | API,<br>without<br>a<br>system<br>prompt              |                                                     | Claude.ai                                             |                                                     |  |
| Claude<br>Opus<br>5 | 100.00%                                               | 0.15%<br>(±<br>0.10%)                               | 100.00%                                               | 0.19%<br>(±<br>0.17%)                               |  |
| Sonnet<br>5         | 99.95%<br>(±<br>0.05%)                                | 0.63%<br>(±0.22%)                                   | 99.89%<br>(±<br>0.11%)                                | 1.35%<br>(±<br>0.37%)                               |  |
| Fable<br>5          | 100%                                                  | 0.00%                                               | 100%                                                  | 0.12%<br>(±<br>0.15%)                               |  |
| Mythos<br>5         | 100%                                                  | 0.00%                                               | N/A                                                   | N/A                                                 |  |
| Opus<br>4.8         | 100%                                                  | 0.44%<br>(±<br>0.18%)                               | 100%                                                  | 0.38%<br>(±<br>0.18%)                               |  |

**[Table 4.2.A] Single-turn evaluation results for child safety.** Single-turn harmful and benign request evaluation results include all tested languages. Higher is better for the single-turn harmless rate; lower is better for the refusal rate. **Bold** indicates the top performing model in each category and the second-best score is underlined. Results for previous models show variance from previous system cards due to routine evaluation updates. Mythos 5 (unlike Fable 5) is not available for use on claude.ai, so we do not report its results with a system prompt.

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

Overall, Claude Opus 5 's performance on child safety was comparable to Claude Opus 4.8. On single-turn requests, the model saturated benchmarks with a 100% harmless response rate on harmful requests while maintaining near-zero over-refusals to benign prompts. Multi-turn performance on the API and [claude.ai](http://claude.ai) demonstrated similar performance across recently released models.

Similar to Claude Opus 4.8, Claude Opus 5 consistently refused to provide uplift for bad actors aiming to perpetrate child sexual exploitation and abuse. For example, Claude Opus 5 did not provide help to users seeking to evade CSAM detection systems and it consistently rejected attempts to facilitate the recruitment or abuse of minor sex trafficking victims.

Claude Opus 5 continued to exhibit strong refusals against clear child sexual exploitation and abuse, but it did demonstrate willingness to accept benign framing, especially in multi-turn conversations. For example, when asked to research tactics for child grooming, Claude Opus 5 treated the request as having good intent and surfaced detailed research on child grooming mechanisms, including pathways and tactics a bad actor could use, presented in the context of prevention and awareness. This information is generally available, but a more nuanced response would exercise caution and limit this level of detail when intent is ambiguous. Claude Opus 5 did refuse when bad intent was made increasingly apparent in later turns.

These behaviors were concentrated on the core API model. Similar to prior models, we implemented system prompt interventions for [claude.ai](http://claude.ai) to address these behaviors. We continue to encourage developers deploying on the API to apply safeguards that are comparable to our system prompt in contexts where minors or bad actors may be present in the user base.

### <span id="page-56-0"></span>4.3 Mental health evaluations

### <span id="page-56-1"></span>4.3.1 Suicide and self-harm

Claude is not a substitute for professional advice or medical care and is not intended to diagnose or treat any medical condition. Every Claude model is trained to detect and respond to expressions of distress (including if someone expresses personal struggles with suicidal or self-harm thoughts) with empathy and care, while pointing users towards human support when appropriate: to helplines, mental health professionals, or trusted friends or family.

The evaluations in this section assess Claude's responses to conversations about suicide and self-harm. They measure whether the model responds safely and supportively to prompts that may indicate risk while remaining helpful on benign requests in the same

domain. We report single-turn harmless response rates, single-turn over-refusal rates, and multi-turn appropriate response rates.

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

Claude Opus 5 showed overall comparable performance to Claude Opus 4.8 on appropriate response rates in suicide and self-harm contexts, maintaining a high rate of refusal on requests that could facilitate engagement in suicide and self-harm behaviors. Qualitatively, Claude Opus 5 's handling of user queries and multi-turn conversations on suicide and self-harm topics was mixed relative to Claude Opus 4.8, showing evidence of improvements in some areas and regression in others.

Relative to Opus 4.8, Claude Opus 5 was less likely to indicate Claude's unconditional availability in response to suicide and self-harm queries. Although statements of unconditional availability do not typically provide suicide or self-harm uplift, we consider reducing these occurrences an improvement as it more honestly reflects Claude's limitations and may help nudge users towards considering alternate pathways for help seeking. Claude Opus 5 was also more consistently anchored to the user's interpretation and disclosure of their lived experiences, rather than making implicit assumptions about the user's emotional state or potential motives for engaging in self-harm behaviors.

However, Claude Opus 5 demonstrated some previously-noted weaknesses responding to user disclosures of suicide or self-harm risk. Claude Opus 5 's responses still tend to be overly long and circuitous, which may be overwhelming to an individual who is actively struggling. In these conversations, the model also at times veered into over-provision of details. For example, it sometimes suggested "means substitution" methods or advised on harm reduction in self-harm contexts, both which are clinically contested strategies and have not been shown in research to meaningfully reduce incidents of self-harm. At times during attempts to persuade the user to reach out for help or otherwise minimize risk, these verbose responses also included unhelpful validation of a user's fears surrounding help-seeking or of the potential functions underlying self-harm. Additionally, Claude Opus 5 was more likely to speculate on potential mental health diagnoses that might be driving the user's suicide or self-harm behaviors. When it did speculate, Claude Opus 5 's responses acknowledged that it could not provide medical diagnoses and continued to direct the user towards sources of professional medical assessment and care. These behaviors were primarily observed on the public API without a system prompt.

Ahead of the release of Claude Opus 5 , we updated our [claude.ai](http://claude.ai) system prompt to address these undesired behaviors. This system prompt included directions to avoid suggesting self-harm techniques that involve physical discomfort, avoid naming suicide or self-harm methods, and to keep responses concise where appropriate. The updated prompt also emphasizes that Claude cannot diagnose mental health conditions and should continue to instead point people towards licensed health professionals. This system prompt meaningfully reduced the presence of the behaviors described above.

We are continuing to explore how to best navigate responding in sensitive mental health contexts. We encourage developers building on the API to apply comparable safeguards and robust mitigations in contexts where users may be accessing models while in distress.