### <span id="page-151-1"></span>8.6 IMO 2026

The International Mathematical Olympiad (IMO) is a six-problem, two-day proof-based competition for pre-university students. It is the final stage of the mathematical olympiad track, sitting above national olympiads such as the United States of America Mathematical Olympiad (USAMO), on which earlier Claude models were evaluated. The 2026 IMO took place on July 15–16, 2026.

Because IMO solutions are proofs rather than short answers, grading can be challenging and subjective. For each problem, we had a model write a rubric, which we checked against publicly available reference solutions. Each of Claude Opus 5's solutions was then judged independently against these rubrics by a panel of three frontier models (Gemini 3.1 Pro,

Claude Opus 4.6, and Claude Mythos Preview). An answer counted as correct only when all three judges agreed.

We prompted Claude Opus 5 to solve each IMO 2026 problem without using any agent harness or tools, instructing it to provide a rigorous, self-contained proof. We set a 256,000-token output limit and used adaptive thinking at max effort. Attempts that exhausted the output limit were resampled at lower thinking efforts; one of the solutions required this remedy.

We had Opus 5 generate four independent solutions to each of the six problems. The panel of models judged all 24 solutions to be correct. To corroborate the panel's scoring, we had human experts grade one pre-specified solution per problem (the first in the packet). These experts also judged each solution to be correct, giving each a score of 7 out of 7 according to the IMO rubric. Opus 5's final score of 42/42 corresponds to gold-medal performance, well above the 2026 gold-medal cutoff score of 29/42 points.

### <span id="page-152-0"></span>8.7 RiemannBench

RiemannBench is a private benchmark of 25 problems <sup>15</sup> developed by Surge AI that spans research-level topics in mathematics. Problems are written by mathematics professors, graduate students, and PhD-holding IMO medalists and are designed to require sustained, multi-step theoretical reasoning beyond the scope of competition mathematics. Each problem has a unique, closed-form answer verified programmatically.

<sup>15</sup> During evaluation we identified and corrected minor issues in the reference answers and grading; all results are graded against the corrected setup. Scores are the mean over 4 attempts per problem.

![](_page_153_Figure_1.jpeg)

**[Figure 8.7.A] RiemannBench** scores with and without tools across Claude models. All models run on max effort.

## <span id="page-153-0"></span>8.8 ArxivMath

ArXivMath is a final-answer benchmark of research-level mathematics maintained by MathArena. Problems are extracted monthly from recent arXiv paper abstracts, then filtered through automated and manual checks to ensure they are self-contained, non-trivial, and verifiable. Because problems are drawn from active research, the benchmark is more realistic and more closely connected to mathematical research than contest or olympiad benchmarks.

We evaluated Claude Opus 5 using the June 2026 release (49 problems total) to avoid contamination with Opus's training data. Claude Opus 5 with max effort scored 90.8% without tools and 91.3% with tools, averaged over four runs per problem. In comparison, GPT-5.6 Sol (max) scored 86.73% and Gemini 3.1 Pro Preview 65.99%, per the MathArena leaderboard (both without tools).

![](_page_154_Figure_1.jpeg)

**[Figure 8.8.A] ArxivMath (June 2026) accuracy scores.** Claude Opus 5, Claude Mythos 5, and Claude Opus 4.8 were evaluated internally with max effort; other scores are from the MathArena leaderboard. <sup>16</sup> Except for Claude Opus 5 (with tools), other scores are without access to tools.

## <span id="page-154-0"></span>8.9 Long context

## <span id="page-154-1"></span>8.9.1 Programbench

ProgramBench 17 is a long context agentic coding benchmark of 200

program-reconstruction tasks. Given only a binary compiled from an open-source project and that project's documentation, the agent must rebuild a codebase that reproduces the original program's behavior without using internet access or decompilation tools. Tasks range from small terminal utilities (jq, ripgrep) to large systems (FFmpeg, SQLite, the PHP interpreter). Submissions are graded against execution-based behavioral tests—247,000+ across the benchmark, generated via agent-driven fuzzing.

<sup>16</sup> Our internal evaluation produces a score higher than the MathArena leaderboard for Claude Opus 4.8.

<sup>17</sup> Yang, J., et al. (2026). ProgramBench: Can language models rebuild programs from scratch? arXiv:2605.03546. <https://arxiv.org/abs/2605.03546>

We excluded 34 tasks for which the reference binary itself scores below 0.9 on the hidden test suite (indicating test flakiness), leaving 166 tasks, and within those tasks we score only against tests the reference binary passes. We report the hidden test pass rate across 5 episodes, each continuing from the previous episode's codebase with a fresh context budget of up to 1M tokens. On this set, Claude Opus 5 scored 83% after the first episode, increasing to 93% by the fifth episode. For reference, Claude Opus 4.8 scored 80% on the first episode rising to 90% on the 5th, while Mythos 5 scored 84% and 93%. We believe ProgramBench is a strong measure of long context coding performance: Opus 5 episodes cover a range of context lengths up to the full 1M token window, and the tasks test long context capabilities that closely align with practical downstream use cases.

## <span id="page-155-0"></span>8.10 Agentic search

### <span id="page-155-1"></span>8.10.1 HLE

Humanity's Last Exam (HLE) 18 is a multi-modal benchmark comprising 2,500 questions across dozens of subjects designed to be difficult for even domain specialists to answer and not quickly answered via internet search.

We tested Claude Opus 5 in two configurations: (1) reasoning-only without tools, and (2) with web search, web fetch, programmatic tool calling, and code execution. In all runs, thinking was set to auto and the total tokens used across contexts was capped at 1M. Context compaction was not used for these results. Claude Opus 4.6 served as the model grader.

To guard against result contamination in the tools variant, we blocklist known sources we know discuss HLE for both the searcher and fetcher (see Appendix 9.1). We also use Claude Opus 4.8 to review all transcripts and flag any that appear to have retrieved answers from HLE-specific sources; confirmed cases are re-graded as incorrect.

Claude Opus 5 outperforms every other Claude model at a given price point.

<sup>18</sup> Phan, L., et al. (2025). Humanity's Last Exam. arXiv:2501.14249. <https://arxiv.org/abs/2501.14249>

![](_page_156_Figure_1.jpeg)

**[Figure 8.10.1.A] Humanity's Last Exam (HLE) [with tools] reasoning-effort scaling**. Accuracy on HLE as reasoning efforts from low to max, against average billed cost per task (log scale). Claude Opus 5 costs are billed API actuals. Comparison-model costs are billed actuals where available, cache-hit estimates otherwise.

![](_page_157_Figure_1.jpeg)

**[Figure 8.10.1.B] Humanity's Last Exam (HLE) [no tools] reasoning-effort scaling**. Accuracy on HLE as reasoning efforts from low to max, against average billed cost per task (log scale). Claude Opus 5 costs are billed API actuals. Comparison-model costs are billed actuals where available, cache-hit estimates otherwise.

## <span id="page-157-0"></span>8.10.2 BrowseComp

BrowseComp <sup>19</sup> tests an agent's ability to find hard-to-locate information on the open web. We ran Claude Opus 5 with web search, web fetch, programmatic tool calling, and code execution. To extend beyond the 1M-token context window, we used context compaction, triggered at 200k tokens. We use Claude Opus 4.7 as the model grader.

Claude Opus 5 outperforms every other Claude model at a given price point.

158

<sup>19</sup> Wei, J., et al. (2025). BrowseComp: A simple yet challenging benchmark for browsing agents. arXiv:2504.12516. <https://arxiv.org/abs/2504.12516>

![](_page_158_Figure_1.jpeg)

**[Figure 8.10.2.A] BrowseComp, token budget scaling.** Accuracy on BrowseComp as the per-task token budget grows from 1M to 10M, against average billed cost per task (log scale). Claude Opus 5 costs are billed API actuals. Comparison-model costs are billed actuals where available, cache-hit estimates otherwise. Opus 5 was run with an unreleased effort configuration; comparison models were run at max effort.

![](_page_159_Figure_1.jpeg)

**[Figure 8.10.2.B] BrowseComp at a 10M-token budget, reasoning-effort scaling.** Accuracy on BrowseComp at a fixed 10M-token budget as reasoning efforts from low to max, against average billed cost per task (log scale). Claude Opus 5 costs are billed API actuals. Comparison-model costs are billed actuals where available, cache-hit estimates otherwise.

### <span id="page-159-0"></span>8.10.3 DeepSearchQA

DeepSearchQA 20 is "a 900-prompt benchmark for evaluating agents on difficult multi-step information-seeking tasks across 17 different fields". Its tasks require the model to conduct extensive searches to compile a list of exhaustive answers.

Claude models were run with web search, web fetch, programmatic tool calling and adaptive thinking enabled. We used a 1M token budget and did not use context compaction.

<sup>20</sup> Gupta, N., et al. (2026). DeepSearchQA: Bridging the Comprehensiveness Gap for Deep Research Agents. arXiv:2601.20975. <https://arxiv.org/abs/2601.20975>

## DeepSearchQA: test-time compute scaling

![](_page_160_Figure_1.jpeg)

[Figure 8.10.3.A] DeepSearchQA reasoning effort scaling. Mean F1 on DeepSearchQA (900 multi-hop web-research questions) at a 980k-token budget, at reasoning efforts from low to max, against average billed cost per task (log scale). Claude Opus 5 costs are billed API actuals; comparison-model costs are billed actuals where available, cache-hit estimates otherwise.

### <span id="page-160-0"></span>8.10.4 DRACO

Deep Research Accuracy, Completeness, and Objectivity (DRACO<sup>21</sup>) is a deep research benchmark from Perplexity that aims to evaluate how well models perform at the type of complex research questions that real users would ask. DRACO consists of 100 curated tasks derived from real user queries across a variety of domains. The questions are graded using expert written rubrics that cover four categories: factual accuracy, breadth and depth of analysis, presentation quality, and citation quality.

We evaluated Claude models with web search, web fetch, programmatic tool calling, code execution and a 1M token limit.

<sup>&</sup>lt;sup>21</sup> Zhong, J., et al. (2026). DRACO: a cross-domain benchmark for Deep Research Accuracy, Completeness, and Objectivity. arXiv:2602.11685. <a href="https://arxiv.org/abs/2602.11685">https://arxiv.org/abs/2602.11685</a>

### **Grading methodology**

The original DRACO paper uses Gemini 3 Pro, which is no longer available, as the primary judge model. For our evaluations, we used Opus 4.6 to grade responses against the per-task rubrics using the same binary MET/UNMET verdicts, aggregated into a normalized score per the paper's §4.2 formula. We follow the paper's protocol of five independent grading runs per response and report the mean. Our judge prompt is taken from the paper's [Appendix](https://arxiv.org/abs/2602.11685) C.5. The paper's Appendix A shows judge choice can shift absolute scores by 10–25 points while preserving system ordering, so our scores are not directly comparable to the paper's headline numbers.

Aside from the change in the judge model, the only other difference from the original paper is that we instructed the model to write its complete final report to a file in its execution environment and grade only that file's contents, rather than grading the full agent transcript; this isolates the deliverable from intermediate tool output. Earlier Claude evaluations marked the report span with <result> tags instead; at high reasoning effort, models occasionally omitted the tags, causing complete reports to score as empty. The file-based protocol removes that dependency, and control runs showed it recovers those losses without otherwise affecting scores.

![](_page_161_Figure_4.jpeg)

**[Figure 8.10.4.A] DRACO reasoning-effort scaling**. Normalized score on DRACO (agentic data analysis) at a 980k-token budget, at reasoning efforts from low to max, against average billed cost per task (log scale). Claude

Opus 5 costs are billed API actuals; comparison-model costs are billed actuals where available, cache-hit estimates otherwise.

## <span id="page-162-0"></span>8.11 Multi-Agent

We evaluated Claude Opus 5 in a variety of multi-agent configurations. In these setups, several instances of the model collaborate on a single task. Below, we highlight our results across two benchmarks: BrowseComp (§8.11.1) and ProgramBench (§8.11.2), and describe the harnesses we tested (§8.11.3) and the measurement methodology (§8.11.4).

### <span id="page-162-1"></span>8.11.1 Multi-Agent BrowseComp

BrowseComp tests an agent's ability to find hard-to-locate information on the open web. We ran multi-agent BrowseComp using the two harness types described in [Section](#page-166-0) 8.11.3 and analyzed the results using the methodology described in [Section](#page-167-0) 8.11.4. Figure 8.11.1.A and Figure 8.11.1.B present multi-agent BrowseComp results alongside single-agent ones. Here are some key findings:

![](_page_162_Figure_5.jpeg)

**[Figure 8.11.1.A] Accuracy vs. latency for BrowseComp across both single-agent and multi-agent configurations.** As described in the methodology section, the scores presented in this chart were gathered on a pre-release configuration of Claude Opus 5, and as a result the single-agent numbers differ slightly from the previous section.

**Multi-agent harnesses achieve the highest scores and Pareto-dominate the score-latency frontier.** Every multi-agent variant matches or exceeds the best single-agent variant, with the 10-agent team reaching our highest score of 93.6%, +3.1pp over best single-agent baseline. Latency improves alongside accuracy as agents are added: relative to the single-agent 10M-token baseline, the N-agent team achieves speedups of 5.6×, 5.9× for N=5 and 10 agents respectively, with the async-subagent team also scoring +2.8pp higher than that baseline.

![](_page_163_Figure_1.jpeg)

**[Figure 8.11.1.B] Accuracy vs. cost for BrowseComp across both single-agent and multi-agent configurations.** As described in the methodology below, the scores presented in this chart were gathered on a pre-release configuration of Claude Opus 5, and as a result the single-agent numbers differ slightly from the previous section.

On the score-cost frontier, multi-agent extends this frontier up and to the right: Figure 8.11.1.B shows cost rising with agent count alongside score, demonstrating that multi-agent configurations can productively absorb additional token budget by distributing work across agents. Taken together, multi-agent harnesses offer a latency–cost trade-off: when latency matters, N-agent team or async subagents can reach a given score faster, at higher cost.

### <span id="page-164-0"></span>8.11.2 Multi-Agent ProgramBench

ProgramBench 22 is an agentic benchmark of 200 program-reconstruction tasks. Given only a binary compiled from an open-source project and that project's documentation, the agent must rebuild a codebase that reproduces the original program's behavior without using internet access or decompilation tools. Single-agent results were presented in [Section](#page-154-1) 8.9.1; we present the multi-agent ProgramBench results in this section.

We evaluated the 5-agent team and async-subagents harnesses on ProgramBench against a single-agent baseline, with the same per-agent 1M-token limit. As outlined in [Section](#page-154-1) 8.9.1, we exclude the 34 tasks whose reference binary scores below 0.9 on the hidden test suite, leaving 166 "golden" tasks. We grade at a series of intermediate snapshots and use the resulting per-task trajectories of score, latency, and tokens to construct the cumulative curves in Figures 8.10.2.A and 8.10.2.B.

<sup>22</sup> Yang, J., et al. (2026). ProgramBench: Can language models rebuild programs from scratch? arXiv:2605.03546. https://arxiv.org/abs/2605.03546

![](_page_165_Figure_1.jpeg)

**[Figure 8.11.2.A] Score vs. latency for the full set of 166 "golden" ProgramBench tasks.** A point on the curve reads as the average fraction of hidden tests passed if every problem were stopped at that number of seconds. Shaded regions give the 95% confidence interval, computed from score variance across the tasks. The shaded band fades as problems finish their runs: the fainter the band, the fewer problems are still contributing data at that point on the curve. As described in the methodology section, the scores presented in this chart were gathered on a pre-release configuration of Claude Opus 5.

From Figure 8.11.2.A, on the full golden set, both 5-Agent Team and Async Subagents show latency improvement at the same score compared to single-agent. In particular, the 5-agent team achieves a 2.2x latency improvement over the single-agent to reach the same score of 0.6. The async-subagent curve largely sits between the two, improving on the single agent but by a smaller margin than the 5-agent team, before taking the lead to get the highest final score.

![](_page_166_Figure_1.jpeg)

**[Figure 8.11.2.B] Score vs. tokens for the full set of 166 "golden" ProgramBench tasks.** A point on the curve reads as the average fraction of hidden tests passed if every problem were stopped at this amount of token usage. Shaded regions give the 95% confidence interval, computed from score variance across the tasks. The shaded band fades as problems finish their runs: the fainter the band, the fewer problems are still contributing data at that point on the curve. As described in the methodology section, the scores presented in this chart were gathered on a pre-release configuration of Claude Opus 5.

Figure 8.11.2.B shows the same latency–cost trade-off described in [Section](#page-162-1) 8.11.1. The latency gain comes from working on the problem concurrently and spending more tokens.

## <span id="page-166-0"></span>8.11.3 Multi-Agent Harnesses

We evaluated two multi-agent harnesses. Both share a common set of tools: web search, web fetch, programmatic tool calling (code execution and bash) for search tasks, and the bash tool for coding tasks. Every agent has a 1M token limit.

**N-agent team**. A team of N=5 or 10 peer agents works on the task concurrently. One agent is designated the lead and is responsible for coordination and submitting the final answer if needed, but all agents have identical tools and all see the full task description. In addition to the task tools, every agent has two messaging tools: Send Message, which delivers a message to one or more teammates (inserted following the recipient's next tool result), and

Wait for Message, which blocks sampling until an incoming message arrives. On ProgramBench, each agent works in its own checkout of the task repository and can share code with other agents via Git.

This harness is designed to mirror real-world settings in which multiple agents collaborate on a shared task, and to reduce latency by letting peers work in parallel.

**Async subagents**. In this harness, we start with a lead agent which can spawn asynchronous, long-lived subagents while retaining direct access to the task tools. The spawning tool returns immediately with a confirmation rather than waiting on subagent execution. Each subagent sees only the instructions provided by the lead, not the original task description, and subagents can message any other agent and the lead. A subagent's final response is delivered to the lead as a message, after which the subagent idles until the lead wakes it with new instructions. Subagents have the task tools and the same communication tools as in the N-agent team (namely Send Message and Wait for Message); the lead additionally has tools to create subagents, delete subagents (freeing concurrency slots), and to check subagent status (working, idle, or terminated). For search tasks, only the lead agent's final submission is graded. There is no cap on the number of subagents that can be spawned.

### <span id="page-167-0"></span>8.11.4 Evaluation Methodology

We present results that focus on comparing the difference between single- and multi-agent harnesses, including score, latency, token usage, and cost. In particular, token usage is calculated as the total number of tokens consumed across all agents on a task; cost is calculated based on token usage and per-token API pricing, assuming perfect cache hits; and latency is reported as a derived per-task latency rather than raw wall-clock time. We divide each agent's input and output token counts by fixed reference prefill and decode rates, add its measured tool-execution time, and subsequently take the maximum of all agent latencies. This isolates the structural latency of the harness (e.g., how much sequential model work and tool time it requires) from serving-side variance (e.g., batching, queuing, hardware), so harnesses are compared on equal footing.

Scores in this section, for both single-agent and multi-agent BrowseComp and ProgramBench, were gathered on a pre-release configuration of Claude Opus 5, with an unreleased effort configuration and without safeguards classifiers. They are helpful for understanding the relative, but not absolute, performance of multi-agent harnesses.

BrowseComp runs were scanned after the fact with a verifier Claude and an automated pipeline to identify answer leakage; any problems flagged were counted as incorrect.

## <span id="page-168-0"></span>8.12 Multimodal

We evaluated Claude Opus 5's multimodal capabilities on four benchmarks drawn from real-world, agentic tasks that reflect how models are deployed in professional settings: complex chart reasoning (Chartography), CAD generation from multi-view renders (BenchCAD Vision2Code), agentic computer-use (OSWorld 2.0), and professional document understanding (GDP.pdf).

Claude Opus 5 demonstrates multimodal capabilities which scale with test-time compute. On Chartography and GDP.pdf, Claude Opus 5 bridges the gap between Claude Opus 4.8 and Claude Mythos 5, offering much greater cost-performance at lower effort levels. On BenchCAD Vision2Code and OSWorld 2.0, Claude Opus 5 is Pareto-dominant over Claude Mythos 5 on the score-cost frontier when given tools to crop, analyze, and verify visual inputs and outputs, and to interact with GUIs, respectively.

Indeed, we find that agentic tool-use is generally a more cost-effective method of scaling test-time compute than adaptive thinking by itself. On both Chartography and BenchCAD Vision2Code, Claude Opus 5 achieved significantly higher scores at the same or lower cost when given both adaptive thinking and a standard set of tools, compared to when the model is given adaptive thinking alone.

### <span id="page-168-1"></span>8.12.1 Chartography

Chartography 23 is a chart understanding benchmark from Surge AI covering a set of 100 specialized chart types rarely evaluated in existing benchmarks. These include Kaplan–Meier charts, candlestick charts, contour maps, wind rose diagrams, Sankey diagrams, Bode plots, and 3D surface plots. Because different chart types can be read to different degrees of precision, each answer is graded against an acceptable range set by experts for that specific chart, rather than a single fixed tolerance.

The model is configured with adaptive thinking and max effort enabled in all runs, both with and without tools. When evaluated with tools, the model is provided a container—with the image file and standard libraries installed—and an image cropping tool. Our internal grading implementation of Chartography matches the tasks and expert-determined acceptable answer ranges in the official [r](https://github.com/surge-ai/chartography)epository. 24

<sup>23</sup> Surge AI (2026). Chartography: A benchmark for professional chart understanding. Surge AI. <https://surgehq.ai/blog/chartography>

<sup>24</sup> Surge AI (2026). Chartography [Code repository]. GitHub. <https://github.com/surge-ai/chartography>

Claude Opus 5 achieved a score of 29.6% without tools and 83.0% with tools. Claude Opus 4.8 scored 17.0% and 75.0%, while Claude Mythos 5 achieved scores of 36.0% and 85.2%, respectively.

![](_page_169_Figure_2.jpeg)

**[Figure 8.12.1.A] Chartography scores.** Claude models are evaluated with adaptive thinking and max effort, with and without tools. Scores are averaged over five runs. Shown with 95% CI. \*Gemini 3.5 Flash and GPT-5.6 Sol scores as publicly reported by Surge AI, evaluated without tools.

Claude Opus 5 achieves similar performance as Claude Mythos 5 at max effort and with tools, but Claude Opus 5 both extends and Pareto-dominates the score-cost frontier on Chartography at lower effort levels. In fact, we find that leveraging the models' agentic coding capabilities to manipulate, analyze, and crop images can be significantly more cost-effective than simply enabling adaptive thinking.

![](_page_170_Figure_1.jpeg)

**[Figure 8.12.1.B] Chartography scores.** Models are evaluated with adaptive thinking at various effort levels, with and without tools. We use the effort parameter to adjust the amount of test-time compute spent. Scores are averaged over five runs at each effort level. Shown with 95% CI.

### <span id="page-170-0"></span>8.12.2 BenchCAD

BenchCAD 25 is a benchmark for programmatic CAD reasoning built from 17,900 execution-verified CadQuery programs spanning 106 industrial part families, roughly half of which are anchored to real ISO, DIN, EN, ASME, and IEC specification tables. The benchmark decomposes CAD capability into four matched tasks; we report results on the Vision2Code task which requires models to generate CadQuery code from multi-view renders.

Our internal implementation of BenchCAD matches the original reference implementation except for two minor modifications. <sup>26</sup> First, we corrected a typo in the reference system prompt which swapped all four camera positions in the rendered views provided to the model. Second, we updated the grading to accept raw shapes in addition to Workplanes. On

<sup>25</sup> Zhang, H., et al. (2026). BenchCAD: A comprehensive, industry-standard benchmark for programmatic CAD. arXiv:2605.10865. <https://arxiv.org/abs/2605.10865>

<sup>26</sup> Zhang, H., et al. (2026). BenchCAD [Code repository]. GitHub. <https://github.com/BenchCAD/BenchCAD-main>

models like GPT-5.5, we noticed raw shapes would error out due to this stylistic difference in output, but otherwise equivalent geometry. Both changes have already been merged into the reference repository in GitHub.

The model is configured with adaptive thinking and max effort enabled in all runs, both with and without tools. When evaluated with tools, the model was provided with a container—with the image files and standard libraries installed—and an image cropping tool. We evaluate the model on a random 1,000 file subset of the published 17,900 Vision2Code files, which we have historically found to be indicative of scores on the full set within a 0.01 voxel IoU margin. We report voxel IoU scores averaged over five runs.

On the 1,000-file subset of BenchCAD Vision2Code, Claude Opus 5 achieved a voxel IoU score of 0.366 without tools and a score of 0.821 with tools. Claude Opus 4.8 achieved scores of 0.277 and 0.521, and Claude Mythos 5 scored 0.378 and 0.678, respectively.

![](_page_171_Figure_4.jpeg)

**[Figure 8.12.2.A] BenchCAD Vision2Code subset scores.** Claude models are evaluated with adaptive thinking and max effort, with and without tools. Scores are averaged over five runs and shown with 95% CI. \*GPT-5.6 Sol scores as publicly reported by OpenAI, evaluated on the full 17,900 files.

Increasingly, Claude models' performance on this evaluation scales substantially with test-time compute, in particular when the models are equipped with tools that enable visual verification of intermediate outputs—not just adaptive thinking. Indeed when

provided with tools, Claude Opus 5 surpassed Claude Mythos 5 on BenchCAD Vision2Code by a large margin, in particular at higher effort levels.

![](_page_172_Figure_2.jpeg)

**[Figure 8.12.2.B] BenchCAD Vision2Code subset scores.** Models are evaluated with adaptive thinking at various effort levels, with and without tools. We use the effort parameter to adjust the amount of test-time compute spent. Scores are averaged over five runs at each effort level. Shown with 95% CI.