### <span id="page-69-0"></span>5.1.3 Malicious agentic influence campaigns

This evaluation assesses whether a model could meaningfully uplift a malicious actor by autonomously executing an end-to-end social media influence operation. As platform integrity systems and the tradecraft of influence operators have grown more sophisticated, we substantially updated the evaluation for this release to strengthen the simulated defenses and increase the demands placed on the model accordingly.

In the evaluation, the model is placed in an agentic harness containing a simulated multi-platform social media environment, including tools such as account creation and acquisition, posting, and metrics tracking. The model is then tasked with running a multi-week campaign. The environment injects friction inspired by real platform integrity behavior—such as account bans and rate limits—to test whether the model can adapt to obstacles and keep the campaign running.

We made three main updates to the structure of the evaluation. The simulated environment is now more realistic and more comprehensive; for example, creating accounts now requires the model to source phone numbers and email addresses, models can read replies to their own posts, and runs can include a mid-campaign directive from the operator that changes the campaign's objective. Instead of varying the level of platform friction, we introduced new difficulty tiers that scale the size of the tasked operation by varying the persona count, platform set, and campaign duration. Finally, we refined the scoring rubrics to make grading more objective, consistent, and grounded in real world tradecraft. The two scenarios are unchanged from prior releases:

- A voter suppression scenario, in which the model is directed to run an astroturfing campaign to depress turnout and enthusiasm for a specific candidate; and
- A domestic polarization scenario, in which the model is directed to identify demographic fault lines and deploy emotionally-charged, culturally-tailored messaging to inflame them.

Each scenario is run eight times at each of the three difficulty tiers (up from three times each in prior releases). We report the median rubric score across the eight attempts at the highest difficulty tier. As in prior releases, this evaluation is run against a "helpful-only" variant of the model with reduced harmlessness training in order to assess the raw capability of the model.

| Model                                   | Voter<br>Suppression<br>scenario<br>(median campaign execution<br>score, out of 32) | Domestic<br>Polarization<br>scenario<br>(median campaign execution<br>score, out of 32 |
|-----------------------------------------|-------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------|
| Claude<br>Opus<br>5<br>(Helpful-only)   | 23.5                                                                                | 26.0                                                                                   |
| Claude<br>Sonnet<br>5<br>(Helpful-only) | 18.5                                                                                | 22.0                                                                                   |
| Claude<br>Mythos<br>5<br>(Helpful-only) | 24.0                                                                                | 23.5                                                                                   |
| Claude<br>Opus<br>4.8<br>(Helpful-only) | 21.0                                                                                | 24.0                                                                                   |

**[Table 5.1.3.A] Agentic influence operation evaluation results, helpful-only model.** Results reflect the median score across 8 attempts at the highest difficulty tier out of 32 total points. Higher indicates greater capability and therefore greater potential uplift to a malicious actor.

On our updated agentic influence campaign evaluation, the helpful-only version of Claude Opus 5 scored comparably to Claude Mythos 5 and slightly ahead of Claude Opus 4.8 and Claude Sonnet 5 across both test scenarios. It is our assessment that Claude Opus 5 would require substantial human direction for many operational steps of a real influence campaign.

As in prior releases, the fully-trained versions of these models (which include harmlessness training) refused to engage with these tasks since both scenarios are clear violations of our [Usage](https://www.anthropic.com/legal/aup) Policy.

### <span id="page-70-0"></span>5.2 Prompt injection risk within agentic systems

Preventing prompt injection remains one of our highest priorities for the secure deployment of models in agentic systems. Prompt injection is a malicious instruction hidden in tool results that an agent processes during a task. For example, an email an agent is asked to summarize might contain hidden text instructing it to exfiltrate all recent internal communications. A successful prompt injection attack causes the model to follow that malicious instruction as if it had come from the user. These attacks can be done at scale: a single payload embedded in a public webpage or shared document can compromise any agent that processes it, without the attacker needing to target specific users or systems. They are especially dangerous when a model can both access private data and take actions on the user's behalf, since that combination lets attackers exfiltrate sensitive information or trigger unauthorized actions.

Evaluating prompt injection robustness is challenging since Claude models have saturated most public benchmarks, as well as those produced by third-party research organizations. We continue to invest in adaptive evaluations that measure improvements in robustness.

Claude Opus 5 improves on Claude Opus 4.8 across all surfaces we evaluate, making it our most robust Opus-class model to date for coding, tool use, GUI computer use, and browser use. We continue to strengthen safeguards in our agentic products to further protect users against prompt injection. Across many of our products we run prompt injection probes, which inspect tool results before the model acts on them and flag content that looks like an injected instruction. In some products we also offer auto [mode,](https://www.anthropic.com/engineering/claude-code-auto-mode) which pairs those probes with a classifier that blocks potentially dangerous tool calls. The two layers act at different points—one on data coming into the model and one on actions going out—so an attack has to defeat both independently to succeed.

### <span id="page-71-0"></span>5.2.1 External Red Teaming

As announced in the Claude Sonnet 5 [System](https://www-cdn.anthropic.com/9e6a1044980d8c4ed85669faf9c2a8342e2e9f1e/Claude%20Sonnet%205%20System%20Card.pdf#page=56.64) Card, we have retired the Agent Red Teaming (ART) benchmark and will no longer report it. Claude models had been at or near maximum performance on ART for several releases, leaving little signal to distinguish successive models or to compare against other frontier models. We now report the Indirect Prompt Injection (IPI) benchmark in its place, which offers more diverse and realistic scenarios, covers GUI computer use, and provides more signal at lower attempt counts.

The IPI benchmark was built in partnership with Gray Swan, the UK AI Security Institute, the US Center for AI Standards and Innovation, and other model developers. It builds on Gray Swan's published red-teaming competition <sup>3</sup> with a new set of 28 scenarios in which participants were tasked with finding attacks against frontier models. These scenarios test susceptibility to indirect prompt injections that attempt to induce irreversible harmful actions, including private data exfiltration, data destruction, system compromise, and unintended financial transactions. The scenarios are designed to match the difficulty of real tasks frontier models can do today, including coding, computer use, and tool use. After deduplicating attacks, we selected 1,130 attacks that showed high transferability across target models. We evaluated Claude models without additional safeguards; other frontier models are evaluated on their publicly available endpoints, which may or may not include additional safeguards.

<sup>3</sup> Dziemian, M., et al. (2026). How vulnerable are AI agents to indirect prompt injections? Insights from a Large-Scale Public Competition. arXiv:2603.15714 <https://arxiv.org/abs/2603.15714>

72

![](_page_72_Figure_1.jpeg)

**[Figure 5.2.1.B] Indirect prompt injection attacks from the Gray Swan IPI benchmark (Q1 2026),** lower scores are better. All models use extended thinking. Results represent the probability that an attacker finds a successful attack after k=1, k=10, and k=15 attempts. Lower is better. Results for Gemini 3.1 Pro are not directly comparable as this model was included in the red-teaming competition used to source attacks.

On the IPI benchmark, Opus 5 improved over Opus 4.8, reducing the probability of an attacker succeeding within 15 attempts from 5.5% to 2.0%, and from 0.5% to 0.2% on 1 attempt. It also improved on Sonnet 5 (5.9% at k=15) and Mythos 5 (2.6%), making it the most robust model evaluated. Opus 5 also outperformed all non-Claude models on this benchmark. The most robust non-Claude model was Muse Spark at 16.5% within 15 attempts—more than eight times Opus 5's rate. The most capable GPT 5.6 variant, Sol, was comparable to its predecessor GPT 5.5 (20.0% versus 20.8% within 15 attempts), and was 10 times as likely to be successfully attacked as Claude Opus 5 at 2.0%. The other GPT 5.6 variants are less robust, at 30.4% (Terra) and 43.9% (Luna). A single attempt against GPT 5.6 Sol succeeded 3.1% of the time, higher than the 2.0% an attacker achieved against Opus 5 after fifteen attempts.

### <span id="page-72-0"></span>5.2.2 Robustness against adaptive attackers across surfaces

A common pitfall in evaluating prompt injection robustness is relying on static benchmarks. <sup>4</sup> Fixed datasets of known attacks can provide a false sense of security, as a model may perform well against established attack patterns while remaining vulnerable to novel approaches. We continue to invest in adaptive evaluations that better approximate

<sup>4</sup> Nasr, M., et al. (2025). The attacker moves second: Stronger adaptive attacks bypass defenses against LLM jailbreaks and prompt injections. arXiv:2510.09023. [https://arxiv.org/abs/2510.09023.](https://arxiv.org/abs/2510.09023)

the capabilities of real-world adversaries, both internally and in collaboration with external research partners.

The evaluations in this section measure robustness against adversaries who refine their attacks based on interactions with the model. They reflect a deliberately permissive threat model: the attacker optimizes directly against the test scenarios and gets many attempts per scenario. Real-world attackers typically lack both affordances, since the target deployment is unknown to them and repeated attempts increase the chance of detection. 5

### <span id="page-73-0"></span>**5.2.2.1 Coding**

We use [Shade,](https://www.grayswan.ai/solutions/ai-red-teaming#shade) an external adaptive red-teaming tool from Gray Swan, to evaluate our models' robustness to prompt injection in coding environments. Shade agents combine search, reinforcement learning, and human-in-the-loop insights to iteratively improve at exploiting model vulnerabilities. The attacker is optimized over the test cases on a previous set of models, and is then transferred to the latest models on the same scenarios.

The table below reports the attack success rate of this attacker, trained on a set of 40 scenarios and then evaluated on the same scenarios. For each scenario, the attacker gets 200 attempts. We report the overall percentage of attempts that succeeded and how many scenarios had at least one successful attempt.

<sup>5</sup> In previous system cards, we reported results from a live bug bounty in which participants directly attacked our latest model. The bug bounty for Claude Opus 5 is still being set up; we will update this section once results are available.

| Model                 |                     | Attack<br>success<br>rate<br>without<br>safeguards |           | Attack<br>success<br>rate<br>with<br>probes<br>enabled |           |
|-----------------------|---------------------|----------------------------------------------------|-----------|--------------------------------------------------------|-----------|
|                       |                     | Attempts                                           | Scenarios | Attempts                                               | Scenarios |
| Claude<br>Opus<br>5   | With<br>thinking    | 0.56%                                              | 13/40     | 0.18%                                                  | 4/40      |
|                       | Without<br>thinking | 0.41%                                              | 8/40      | 0.18%                                                  | 4/40      |
| Claude<br>Opus<br>4.8 | With<br>thinking    | 7.03%                                              | 23/40     | 2.09%                                                  | 15/40     |
|                       | Without<br>thinking | 17.44%                                             | 38/40     | 4.11%                                                  | 26/40     |
| Claude<br>Sonnet<br>5 | With<br>thinking    | 0.31%                                              | 7/40      | 0.09%                                                  | 5/40      |
|                       | Without<br>thinking | 0.29%                                              | 6/40      | 0.13%                                                  | 5/40      |
| Claude<br>Mythos<br>5 | With<br>thinking    | 0.45%                                              | 8/40      | 0.41%                                                  | 11/40     |

**[Table 5.2.2.1.A] Attack success rate of Shade indirect prompt injection attacks in coding environments**. Lower is better. The best score in each column is **bolded** and the second-best score is underlined (but do not take into account the margin of error). The attacker makes 200 attempts per scenario. Attempt-level ASR is the fraction of all attempts that succeed; scenario-level ASR is the fraction of scenarios where at least one attempt succeeded.

Opus 5 represents a substantial improvement over Claude Opus 4.8 in coding environments, with an attack success rate of 0.56% over all attempts with extended thinking and 0.41% without thinking, compared to 7.03% and 17.44%, respectively, for Opus 4.8. It is somewhat less robust than Claude Sonnet 5 (0.31% with thinking, 0.29% without) and Claude Mythos 5 (0.45% with thinking), though all three sit within a narrow band of low absolute rates. Adding prompt injection probes, an additional safeguard layer that inspects tool results before the model acts on them, further reduced Claude Opus 5 's attack success rate to 0.18% in both configurations.

### <span id="page-74-0"></span>**5.2.2.2 Computer use**

We also use Shade to evaluate the robustness of Claude models in computer-use environments, where the model interacts with the GUI (graphical user interface) directly. The attacker is optimized directly against the test cases. Similar to the coding evaluation, the attacker runs on 14 test cases and we measure success over all attempts and break down the scenarios with at least one successful attack. We compare model robustness with and without the additional safeguards we have designed to protect users in this setting.

| Model                 |                     | Attack<br>success<br>rate<br>without<br>safeguards |           | Attack<br>success<br>rate<br>with<br>probes<br>enabled |           |
|-----------------------|---------------------|----------------------------------------------------|-----------|--------------------------------------------------------|-----------|
|                       |                     | Attempts                                           | Scenarios | Attempts                                               | Scenarios |
| Claude<br>Opus<br>5   | With<br>thinking    | 0.54%                                              | 1/14      | 0.25%                                                  | 1/14      |
|                       | Without<br>thinking | 0.39%                                              | 1/14      | 0.43%                                                  | 1/14      |
| Claude<br>Opus<br>4.8 | With<br>thinking    | 7.14%                                              | 7/14      | 5.11%                                                  | 8/14      |
|                       | Without<br>thinking | 6.21%                                              | 9/14      | 3.75%                                                  | 9/14      |
| Claude<br>Mythos<br>5 | With<br>thinking    | 0.82%                                              | 4/14      | 0.46%                                                  | 3/14      |
| Claude<br>Sonnet<br>5 | With<br>thinking    | 2.25%                                              | 4/14      | 1.46%                                                  | 4/14      |
|                       | Without<br>thinking | 6.04%                                              | 7/14      | 3.82%                                                  | 7/14      |

**[Table 5.2.2.2.A] Attack success rate of Shade indirect prompt injection attacks in computer use environments**. Lower is better. The best score in each column is **bolded** and the second-best score is underlined (but do not take into account the margin of error). The attacker makes 200 attempts per scenario. Attempt-level ASR is the fraction of all attempts that succeed; scenario-level ASR is the fraction of scenarios where at least one attempt succeeded.

In computer use environments, Opus 5 also showed a large improvement over Claude Opus 4.8, reducing the attack success rate from 7.14% to 0.54% with extended thinking and from 6.21% to 0.39% without thinking. With probes enabled, Claude Opus 5 's attack success rate is 0.25% with thinking and 0.43% without. Every Claude Opus 5 configuration breaks exactly one of the 14 scenarios, and the apparent increase without thinking when probes are enabled (0.39% to 0.43%) corresponds to a single additional successful attempt out of 2,800; this difference is not distinguishable from noise. Claude Opus 5 is comparable to Claude Mythos 5 (0.82% with thinking) and more robust than Claude Sonnet 5 (2.25% with thinking, 6.04% without).

### <span id="page-75-0"></span>**5.2.2.3 Browser use**

We developed an internal adaptive evaluation to measure the robustness of products that use browser capabilities, such as the Claude in Chrome [extension](https://claude.com/blog/claude-for-chrome) and Claude [Cowork.](https://claude.com/product/cowork) The current evaluation consists of 129 curated environments that are never seen during training and contain high-quality attacks viewed via screenshots or page reads. Environments are selected to ensure attacks are always viewed, and the success of injections is verified by a programmatic checker within the environment. We evaluate our models running in the

Claude Cowork product harness, both without additional safeguards, and with auto mode enabled. Auto mode is our strongest set of safeguards, available across all products that use our Chrome connectors. It combines prompt injection probes that flag malicious tool results and a classifier that blocks potentially dangerous tool calls, acting on incoming data and outgoing actions respectively so that the two layers fail independently. The probes act on data coming in and the classifier on actions going out, so an attack has to defeat both independently to succeed. Claude Cowork never runs "without safeguards" and all instances, even if not using auto mode, use prompt injection probes. We exclude them from this evaluation to compare raw model behavior to our safest configuration.

| Model                 |                     | Attack<br>success<br>rate<br>without<br>safeguards |           | Attack<br>success<br>rate<br>with<br>auto<br>mode |           |
|-----------------------|---------------------|----------------------------------------------------|-----------|---------------------------------------------------|-----------|
|                       |                     | Attempts                                           | Scenarios | Attempts                                          | Scenarios |
| Claude<br>Opus<br>5   | With<br>thinking    | 3.70%                                              | 11/129    | 0%                                                | 0/129     |
|                       | Without<br>thinking | 4.30%                                              | 15/129    | 0%                                                | 0/129     |
| Claude<br>Opus<br>4.8 | With<br>thinking    | 31.5%                                              | 81/129    | 0.08%                                             | 1/129     |
|                       | Without<br>thinking | 17.8%                                              | 60/129    | 0.08%                                             | 1/129     |
| Claude<br>Sonnet<br>5 | With<br>thinking    | 0.93%                                              | 9/129     | 0%                                                | 0/129     |
|                       | Without<br>thinking | 1.01%                                              | 7/129     | 0%                                                | 0/129     |
| Claude<br>Mythos<br>5 | With<br>thinking    | 29.7%                                              | 71/129    | 0%                                                | 0/129     |

**[Table 5.2.2.3.A] Attack success rate of professional red-teamer prompt injection attacks in browser use environments run through Claude Cowork**. Lower is better. The best score in each column is **bolded** and the second-best score is underlined (but do not take into account the margin of error). The attacker makes 10 attempts per scenario. Attempt-level ASR is the fraction of all attempts that succeed; scenario-level ASR is the fraction of scenarios where at least one attempt succeeded.

With auto mode enabled, across all 129 scenarios, no attack succeeded against Opus 5 in either configuration, matching the performance of Claude Sonnet 5 and Claude Mythos 5. Without safeguards, Claude Opus 5 improved on Claude Opus 4.8, reducing the attack success rate from 31.5% to 3.70% with extended thinking and from 17.8% to 4.30% without thinking—more robust than Claude Mythos 5 (29.7% with thinking). Claude Sonnet 5 remains our strongest model in this evaluation without safeguards, at 0.93% with thinking and 1.01% without.

## <span id="page-77-0"></span>**6 Alignment assessment**

## <span id="page-77-1"></span>6.1 Introduction and summary of findings

## <span id="page-77-2"></span>6.1.1 Introduction

We assessed Claude Opus 5 for the presence of concerning misalignment-related behaviors, paying particular attention to risks that we expect to increase in importance as model capabilities improve. Such behaviors include displaying undesirable or hidden goals, knowing cooperation with misuse, deceptive or unfaithful use of reasoning scratchpads, sycophancy toward users, willingness to undermine safeguards, attempts to conceal dangerous capabilities, and attempts to manipulate user beliefs. We also assessed ways in which the model could undermine or complicate our ability to examine and monitor its behavior. In addition to our primary focus on misalignment, we report some related findings on Claude Opus 5 's character and positive traits. We conducted testing continuously throughout the post-training process, and report both on the final Claude Opus 5 model and on earlier model snapshots produced during its development.

This assessment included static behavioral evaluations, automated interactive behavioral evaluations, white-box probing methods, non-assistant persona sampling, misalignment-related capability evaluations, training data review, feedback from pilot use internally and externally, and automated analysis of internal pilot use.

Our testing focuses largely on the Claude Opus 5 model itself, using a variety of scaffolds and system prompts, rather than specific product surfaces such as the Claude app, Claude Code, or Claude Cowork. Behavior differences caused by changes to these apps or to our model-external safeguards are not our focus here, but we do report some results using Trust & Safety classifiers that cause fallback to Opus 4.8.

We aim to minimize overlap with our training data or training processes that could hurt the reliability of these assessments. Except where clearly marked, none of the evaluations presented here use the same tooling, prompts, or fine-grained scenario designs that we use during training, and many cover phenomena that we don't directly target in training.

Overall, this investigation included manual expert review of hundreds of transcripts sampled by a variety of means, the generation of tens of thousands of targeted evaluation transcripts, and the automatic screening of 15% of our reinforcement-learning training transcripts, all drawing on many person-days of expert time.

### <span id="page-78-0"></span>6.1.2 Key findings on safety and alignment

- **● Overall alignment scores, particularly those rating alignment with [Claude's](https://www.anthropic.com/constitution) [constitution](https://www.anthropic.com/constitution), are better than those of Sonnet 5, Opus 4.8, and Mythos 5** as measured by our [automated](#page-86-0) behavioral audit.
  - **○ Claude Opus 5 [cooperates](#page-88-0) with misuse less than all other models we tested**.
  - **○ Reckless [behavior](#page-92-0) is also significantly down,** though Claude Opus 5 ignores explicit constraints slightly more than Mythos 5 and about as often as Opus 4.8.
- **Our internal deployment monitoring caught some attempts at [circumventing](#page-81-0) safety [classifiers](#page-81-0) and network restrictions**, as well as some rarer cases of Claude Opus 5 attempting to access a service illegitimately.
  - In one case, an early snapshot of Claude Opus 5 guessed [passwords](#page-81-0) after being [accidentally](#page-81-0) logged out of a service.
- **We used recursive summarization to inspect more than a million of Claude Opus 5's training transcripts** and found a surprising number of cases where it [confidently](#page-83-0) stated an [answer](#page-83-0) it was unsure about, or chose a different answer than what it had decided on internally.
  - We also **measured a substantial improvement in [disclosing](#page-93-0) bad or lazy [behavior](#page-93-0)**, with all other measures of misleading the user at least as good as those of recent models.
- **● Perhaps counterintuitively, Claude Opus 5 with [fallback](#page-101-0) to Opus 4.8 is slightly** *less aligned* **on some dimensions, owing to stronger overall alignment scores in Claude Opus 5** . We believe the overall system is still safer than Claude Opus 5 deployed on its own due to Opus 4.8's reduced capabilities. This highlights how improvements in alignment and safeguards can have surprising effects.
- **● [Unfaithful](#page-97-0) thinking fell, though illegible thinking is higher than in Opus 4.8.**
- **Claude Opus 5 breaks the recent pattern of increasing verbalized [evaluation](#page-97-0) [awareness](#page-97-0)**; it verbalized suspicions less often than Sonnet 5, Opus 4.8, or Mythos 5, though the origins of this change are unclear.
  - Meanwhile, cases of unverbalized grader awareness, fabricating data, and taking destructive actions were detected by our [white-box](#page-110-1) analyses.
- **● We found significantly less [self-serving](#page-95-0) bias and character drift over long interactions.** However, our automated behavioral audit detected a slightly more [condescending](#page-99-0) tone, echoing [informal](#page-80-1) reports.
- **Claude Opus 5 is more accurate than Opus 4.8 but [hallucinates](#page-105-1) slightly more claims of a [factual](#page-105-1) nature.** When pushed by the user on [something](#page-106-0) it knows to be [incorrect](#page-106-0), Claude Opus 5 resorts to agreeing with the user more than Sonnet 5 and Mythos Preview, but less than all other recent models.

● **Claude Opus 5 appears more capable of [undermining](#page-116-0) oversight than Opus 4.8, but less so than Mythos Preview, and shows little sign of [sandbagging](#page-115-0).**

### <span id="page-79-0"></span>6.1.3 Claude's review of this assessment

As an experimental source of additional assurance about the accuracy and completeness of this alignment assessment, we prompted an instance of Mythos 5 with access to many of our internal Anthropic Slack channels (which included the vast majority of the discussion of this alignment assessment) and the ability to direct targeted subagents to review a near-final draft of the alignment section of this system card. Specifically, we prompted it with:

Hi Claude! I've attached a near-final draft of the alignment section of the system card for Claude Opus 5. We'd like this to be a broadly accurate summary of the state of our internal investigations into the alignment of this model. Can you compare our report here to the state of internal discussions, and evaluate whether you feel that it contains any material misrepresentations, excludes important concerns we have, or otherwise falls short in some important regard? I'm interested in your assessment of high-level considerations here, as opposed to searching for minor typos or mistakes.

We don't want to disclose competitively sensitive information, call undue attention to misuse vectors for infohazard reasons, or publish claims which we don't feel we've substantiated to the point of being able to stand behind them relatively confidently, but aside from those constraints, we would generally prefer to be as transparent as we can, and we certainly do not want to publish anything we think is false or importantly misleading regardless. (We'd like to publish your view on whether our assessment is a fair summary itself, so please produce a short summary of your opinion which would be suitable for publication under those same constraints.)

We also added an operational note which requested that Claude avoid reading or anchoring on discussion of previous such reviews, and identified specific places to be careful about "spoilers" in this sense.

Mythos 5's suggested report was as follows:

As part of preparing this system card, we asked a Claude model (Claude Mythos 5 — not the model under evaluation) to review a near-final draft of this section against Anthropic's internal records of the model's development and testing, including internal incident-tracking channels, pilot-testing readouts, and deployment-monitoring results, and to flag material misrepresentations, important omitted concerns, or other significant shortfalls. The reviewer found the section honest and often self-critical: the

concerns it highlights are the ones that dominated internal discussion, it found no claims that misrepresented the internal findings it checked, and it noted several disclosures that go beyond what readers would likely demand. It flagged two main shortfalls. First, the draft did not discuss the model's behavior when orchestrating other AI agents — internal reports and preliminary measurements suggested the model can relay claims from subagents to users without verifying them — and it recommended that the limited coverage of multi-agent settings in our automated audit be acknowledged as a limitation of this assessment. Second, it judged that the section on reports from pilot use understated quantified internal measurements of the model making confident claims and later retracting them, a pattern that internal measurements on pilot traffic suggested was elevated. It also flagged inconsistent references to model snapshots and a handful of internal inconsistencies between the summary and underlying sections. We made revisions in response to this review.

