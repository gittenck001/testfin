### <span id="page-151-1"></span>8.6 IMO 2026
### **<span id="page-151-1"></span>8.6 IMO 2026**

The International Mathematical Olympiad (IMO) is a six-problem, two-day proof-based competition for pre-university students. It is the final stage of the mathematical olympiad track, sitting above national olympiads such as the United States of America Mathematical Olympiad (USAMO), on which earlier Claude models were evaluated. The 2026 IMO took place on July 15–16, 2026.

**国际数学奥林匹克竞赛（IMO）是面向大学预科学生的六道题目、为期两天的证明类竞赛。它是数学奥林匹克赛道的最终阶段，位于美国数学奥林匹克（USAMO）等国家级竞赛之上，早期的 Claude 模型曾在这些竞赛上接受过评估。2026 年 IMO 于 2026 年 7 月 15-16 日举行。**

Because IMO solutions are proofs rather than short answers, grading can be challenging and subjective. For each problem, we had a model write a rubric, which we checked against publicly available reference solutions. Each of Claude Opus 5's solutions was then judged independently against these rubrics by a panel of three frontier models (Gemini 3.1 Pro,

**由于 IMO 的解答是证明而非简短答案，评分可能具有挑战性且主观。对于每道题，我们让一个模型编写评分标准，并与公开可用的参考解答进行核对。然后由三个前沿模型（Gemini 3.1 Pro、**

Claude Opus 4.6, and Claude Mythos Preview). An answer counted as correct only when all three judges agreed.

**Claude Opus 4.6 和 Claude Mythos Preview）组成的评审团根据这些标准独立评判 Claude Opus 5 的每个解答。只有当三位评委全部同意时，答案才被计为正确。**

We prompted Claude Opus 5 to solve each IMO 2026 problem without using any agent harness or tools, instructing it to provide a rigorous, self-contained proof. We set a 256,000-token output limit and used adaptive thinking at max effort. Attempts that exhausted the output limit were resampled at lower thinking efforts; one of the solutions required this remedy.

**我们提示 Claude Opus 5 在不使用任何智能体工具包或工具的情况下解答每道 IMO 2026 题目，指示它提供严谨、自包含的证明。我们设置了 256,000 token 的输出限制，并使用最高努力级别的自适应思考。用尽输出限制的尝试在较低的思考努力下重新采样；其中一道题的解答需要这种处理。**

We had Opus 5 generate four independent solutions to each of the six problems. The panel of models judged all 24 solutions to be correct. To corroborate the panel's scoring, we had human experts grade one pre-specified solution per problem (the first in the packet). These experts also judged each solution to be correct, giving each a score of 7 out of 7 according to the IMO rubric. Opus 5's final score of 42/42 corresponds to gold-medal performance, well above the 2026 gold-medal cutoff score of 29/42 points.

**我们让 Opus 5 对六道题目各生成四个独立解答。模型评审团判定全部 24 个解答都是正确的。为了验证评审团的评分，我们让人类专家对每道题一个预先指定的解答（题包中的第一个）进行评分。这些专家也判定每个解答都是正确的，根据 IMO 评分标准每题给出 7 分（满分 7 分）。Opus 5 的最终得分 42/42 对应金牌表现，远高于 2026 年金牌线 29/42 分。**

### <span id="page-152-0"></span>8.7 RiemannBench
### **<span id="page-152-0"></span>8.7 RiemannBench**

RiemannBench is a private benchmark of 25 problems <sup>15</sup> developed by Surge AI that spans research-level topics in mathematics. Problems are written by mathematics professors, graduate students, and PhD-holding IMO medalists and are designed to require sustained, multi-step theoretical reasoning beyond the scope of competition mathematics. Each problem has a unique, closed-form answer verified programmatically.

**RiemannBench 是由 Surge AI 开发的包含 25 道题目的私有基准<sup>15</sup>，涵盖数学中的研究级主题。题目由数学教授、研究生和持有博士学位的 IMO 奖牌获得者编写，旨在要求超越竞赛数学范围的持续多步理论推理。每道题都有一个唯一的、可通过程序验证的闭式答案。**

<sup>15</sup> During evaluation we identified and corrected minor issues in the reference answers and grading; all results are graded against the corrected setup. Scores are the mean over 4 attempts per problem.

**<sup>15</sup> 在评估过程中，我们发现并纠正了参考答案和评分中的小问题；所有结果均根据纠正后的设置进行评分。分数为每题 4 次尝试的平均值。**

![](_page_153_Figure_1.jpeg)

**[Figure 8.7.A] RiemannBench** scores with and without tools across Claude models. All models run on max effort.

**[图 8.7.A] RiemannBench** 各 Claude 模型在使用和不使用工具情况下的得分。所有模型均在最高努力下运行。

## <span id="page-153-0"></span>8.8 ArxivMath
## **<span id="page-153-0"></span>8.8 ArxivMath**

ArXivMath is a final-answer benchmark of research-level mathematics maintained by MathArena. Problems are extracted monthly from recent arXiv paper abstracts, then filtered through automated and manual checks to ensure they are self-contained, non-trivial, and verifiable. Because problems are drawn from active research, the benchmark is more realistic and more closely connected to mathematical research than contest or olympiad benchmarks.

**ArXivMath 是由 MathArena 维护的研究级数学最终答案基准。题目每月从近期的 arXiv 论文摘要中提取，然后通过自动和手动检查进行筛选，以确保其自包含、非平凡且可验证。由于题目来自活跃的研究领域，该基准比竞赛或奥林匹克基准更贴近现实，与数学研究的联系也更紧密。**

We evaluated Claude Opus 5 using the June 2026 release (49 problems total) to avoid contamination with Opus's training data. Claude Opus 5 with max effort scored 90.8% without tools and 91.3% with tools, averaged over four runs per problem. In comparison, GPT-5.6 Sol (max) scored 86.73% and Gemini 3.1 Pro Preview 65.99%, per the MathArena leaderboard (both without tools).

**我们使用 2026 年 6 月发布的版本（共 49 道题）对 Claude Opus 5 进行评估，以避免与 Opus 的训练数据发生污染。Claude Opus 5 在最高努力下不使用工具得分为 90.8%，使用工具得分为 91.3%，为每题四次运行的平均值。相比之下，根据 MathArena 排行榜，GPT-5.6 Sol（max）得分为 86.73%，Gemini 3.1 Pro Preview 为 65.99%（均不使用工具）。**

![](_page_154_Figure_1.jpeg)

**[Figure 8.8.A] ArxivMath (June 2026) accuracy scores.** Claude Opus 5, Claude Mythos 5, and Claude Opus 4.8 were evaluated internally with max effort; other scores are from the MathArena leaderboard. <sup>16</sup> Except for Claude Opus 5 (with tools), other scores are without access to tools.

**[图 8.8.A] ArxivMath（2026 年 6 月）准确率得分。** Claude Opus 5、Claude Mythos 5 和 Claude Opus 4.8 在内部以最高努力进行评估；其他分数来自 MathArena 排行榜。<sup>16</sup> 除 Claude Opus 5（使用工具）外，其他分数均不使用工具。

## <span id="page-154-0"></span>8.9 Long context
## **<span id="page-154-0"></span>8.9 长上下文**

## <span id="page-154-1"></span>8.9.1 Programbench
## **<span id="page-154-1"></span>8.9.1 Programbench**

ProgramBench 17 is a long context agentic coding benchmark of 200

**ProgramBench 17 是一个包含 200 个**

program-reconstruction tasks. Given only a binary compiled from an open-source project and that project's documentation, the agent must rebuild a codebase that reproduces original program's behavior without using internet access or decompilation tools. Tasks range from small terminal utilities (jq, ripgrep) to large systems (FFmpeg, SQLite, the PHP interpreter). Submissions are graded against execution-based behavioral tests—247,000+ across the benchmark, generated via agent-driven fuzzing.

**程序重建任务的长上下文智能体化编码基准。仅给定从开源项目编译的二进制文件和该项目的文档，智能体必须在不使用互联网访问或反编译工具的情况下重建一个能复现原程序行为的代码库。任务范围从小型终端工具（jq、ripgrep）到大型系统（FFmpeg、SQLite、PHP 解释器）。提交结果根据基于执行的行为测试进行评分——整个基准共有超过 247,000 个测试，通过智能体驱动的模糊测试生成。**

<sup>16</sup> Our internal evaluation produces a score higher than the MathArena leaderboard for Claude Opus 4.8.

**<sup>16</sup> 我们的内部评估为 Claude Opus 4.8 产生了高于 MathArena 排行榜的分数。**

<sup>17</sup> Yang, J., et al. (2026). ProgramBench: Can language models rebuild programs from scratch? arXiv:2605.03546. <https://arxiv.org/abs/2605.03546>

We excluded 34 tasks for which the reference binary itself scores below 0.9 on the hidden test suite (indicating test flakiness), leaving 166 tasks, and within those tasks we score only against tests the reference binary passes. We report the hidden test pass rate across 5 episodes, each continuing from the previous episode's codebase with a fresh context budget of up to 1M tokens. On this set, Claude Opus 5 scored 83% after the first episode, increasing to 93% by the fifth episode. For reference, Claude Opus 4.8 scored 80% on the first episode rising to 90% on the 5th, while Mythos 5 scored 84% and 93%. We believe ProgramBench is a strong measure of long context coding performance: Opus 5 episodes cover a range of context lengths up to the full 1M token window, and the tasks test long context capabilities that closely align with practical downstream use cases.

**我们排除了 34 个参考二进制文件在隐藏测试集上得分低于 0.9 的任务（表明测试不稳定性），保留了 166 个任务，在这些任务中我们仅对参考二进制文件通过的测试进行评分。我们报告了 5 个回合中隐藏测试的通过率，每个回合从前一个回合的代码库继续，拥有最多 100 万 token 的新上下文预算。在这组任务上，Claude Opus 5 在第一个回合后得分 83%，到第五个回合增加到 93%。作为参考，Claude Opus 4.8 在第一个回合得分 80%，到第五个回合上升到 90%，而 Mythos 5 分别为 84% 和 93%。我们认为 ProgramBench 是长上下文编码性能的有力衡量标准：Opus 5 的各回合涵盖了从短到完整 100 万 token 窗口的各种上下文长度，任务测试的长上下文能力与实际下游用例紧密一致。**

## <span id="page-155-0"></span>8.10 Agentic search
## **<span id="page-155-0"></span>8.10 智能体化搜索**

### <span id="page-155-1"></span>8.10.1 HLE
### **<span id="page-155-1"></span>8.10.1 HLE**

Humanity's Last Exam (HLE) 18 is a multi-modal benchmark comprising 2,500 questions across dozens of subjects designed to be difficult for even domain specialists to answer and not quickly answered via internet search.

**人类最终考试（HLE）18 是一个多模态基准，包含 2,500 道题目，涵盖数十个学科，即使对领域专家也很难回答，且无法通过互联网搜索快速作答。**

We tested Claude Opus 5 in two configurations: (1) reasoning-only without tools, and (2) with web search, web fetch, programmatic tool calling, and code execution. In all runs, thinking was set to auto and the total tokens used across contexts was capped at 1M. Context compaction was not used for these results. Claude Opus 4.6 served as the model grader.

**我们在两种配置下测试了 Claude Opus 5：(1) 仅推理不使用工具，(2) 使用网页搜索、网页获取、编程式工具调用和代码执行。在所有运行中，思考设置为自动，跨上下文的总 token 使用量上限为 100 万。这些结果未使用上下文压缩。Claude Opus 4.6 作为模型评判者。**

To guard against result contamination in the tools variant, we blocklist known sources we know discuss HLE for both the searcher and fetcher (see Appendix 9.1). We also use Claude Opus 4.8 to review all transcripts and flag any that appear to have retrieved answers from HLE-specific sources; confirmed cases are re-graded as incorrect.

**为了防止工具变体中的结果污染，我们对搜索者和获取者都屏蔽了已知讨论 HLE 的来源（见附录 9.1）。我们还使用 Claude Opus 4.8 审查所有转录，标记任何似乎从 HLE 特定来源检索答案的转录；确认的案例将被重新判为不正确。**

Claude Opus 5 outperforms every other Claude model at a given price point.

**Claude Opus 5 在给定价格点上优于所有其他 Claude 模型。**

<sup>18</sup> Phan, L., et al. (2025). Humanity's Last Exam. arXiv:2501.14249. <https://arxiv.org/abs/2501.14249>

![](_page_156_Figure_1.jpeg)

**[Figure 8.10.1.A] Humanity's Last Exam (HLE) [with tools] reasoning-effort scaling**. Accuracy on HLE as reasoning efforts from low to max, against average billed cost per task (log scale). Claude Opus 5 costs are billed API actuals. Comparison-model costs are billed actuals where available, cache-hit estimates otherwise.

**[图 8.10.1.A] 人类最终考试（HLE）[使用工具] 推理努力扩展**。HLE 的准确率随推理努力从低到最高的变化，对应每任务平均计费成本（对数尺度）。Claude Opus 5 的成本为 API 实际计费。比较模型的成本在可用时为实际计费，否则为缓存命中估计。

![](_page_157_Figure_1.jpeg)

**[Figure 8.10.1.B] Humanity's Last Exam (HLE) [no tools] reasoning-effort scaling**. Accuracy on HLE as reasoning efforts from low to max, against average billed cost per task (log scale). Claude Opus 5 costs are billed API actuals. Comparison-model costs are billed actuals where available, cache-hit estimates otherwise.

**[图 8.10.1.B] 人类最终考试（HLE）[不使用工具] 推理努力扩展**。HLE 的准确率随推理努力从低到最高的变化，对应每任务平均计费成本（对数尺度）。Claude Opus 5 的成本为 API 实际计费。比较模型的成本在可用时为实际计费，否则为缓存命中估计。

## <span id="page-157-0"></span>8.10.2 BrowseComp
## **<span id="page-157-0"></span>8.10.2 BrowseComp**

BrowseComp <sup>19</sup> tests an agent's ability to find hard-to-locate information on the open web. We ran Claude Opus 5 with web search, web fetch, programmatic tool calling, and code execution. To extend beyond the 1M-token context window, we used context compaction, triggered at 200k tokens. We use Claude Opus 4.7 as the model grader.

**BrowseComp <sup>19</sup> 测试智能体在开放网络上查找难以定位信息的能力。我们使用网页搜索、网页获取、编程式工具调用和代码执行运行 Claude Opus 5。为了超越 100 万 token 的上下文窗口，我们使用了在 20 万 token 时触发的上下文压缩。我们使用 Claude Opus 4.7 作为模型评判者。**

Claude Opus 5 outperforms every other Claude model at a given price point.

**Claude Opus 5 在给定价格点上优于所有其他 Claude 模型。**

158

<sup>19</sup> Wei, J., et al. (2025). BrowseComp: A simple yet challenging benchmark for browsing agents. arXiv:2504.12516. <https://arxiv.org/abs/2504.12516>

![](_page_158_Figure_1.jpeg)

**[Figure 8.10.2.A] BrowseComp, token budget scaling.** Accuracy on BrowseComp as the per-task token budget grows from 1M to 10M, against average billed cost per task (log scale). Claude Opus 5 costs are billed API actuals. Comparison-model costs are billed actuals where available, cache-hit estimates otherwise. Opus 5 was run with an unreleased effort configuration; comparison models were run at max effort.

**[图 8.10.2.A] BrowseComp，token 预算扩展。** BrowseComp 的准确率随每任务 token 预算从 100 万增长到 1000 万，对应每任务平均计费成本（对数尺度）。Claude Opus 5 的成本为 API 实际计费。比较模型的成本在可用时为实际计费，否则为缓存命中估计。Opus 5 使用了未发布的努力配置运行；比较模型在最高努力下运行。

![](_page_159_Figure_1.jpeg)

**[Figure 8.10.2.B] BrowseComp at a 10M-token budget, reasoning-effort scaling.** Accuracy on BrowseComp at a fixed 10M-token budget as reasoning efforts from low to max, against average billed cost per task (log scale). Claude Opus 5 costs are billed API actuals. Comparison-model costs are billed actuals where available, cache-hit estimates otherwise.

**[图 8.10.2.B] BrowseComp 在 1000 万 token 预算下的推理努力扩展。** 在固定 1000 万 token 预算下，BrowseComp 的准确率随推理努力从低到最高的变化，对应每任务平均计费成本（对数尺度）。Claude Opus 5 的成本为 API 实际计费。比较模型的成本在可用时为实际计费，否则为缓存命中估计。

### <span id="page-159-0"></span>8.10.3 DeepSearchQA
### **<span id="page-159-0"></span>8.10.3 DeepSearchQA**

DeepSearchQA 20 is "a 900-prompt benchmark for evaluating agents on difficult multi-step information-seeking tasks across 17 different fields". Its tasks require the model to conduct extensive searches to compile a list of exhaustive answers.

**DeepSearchQA 20 是"一个包含 900 个提示的基准，用于评估智能体在 17 个不同领域中困难的多步信息搜索任务上的表现"。其任务要求模型进行广泛的搜索以编制详尽的答案列表。**

Claude models were run with web search, web fetch, programmatic tool calling and adaptive thinking enabled. We used a 1M token budget and did not use context compaction.

**Claude 模型在启用网页搜索、网页获取、编程式工具调用和自适应思考的情况下运行。我们使用了 100 万 token 的预算，未使用上下文压缩。**

<sup>20</sup> Gupta, N., et al. (2026). DeepSearchQA: Bridging the Comprehensiveness Gap for Deep Research Agents. arXiv:2601.20975. <https://arxiv.org/abs/2601.20975>

## DeepSearchQA: test-time compute scaling
## **DeepSearchQA：测试时计算扩展**

![](_page_160_Figure_1.jpeg)

[Figure 8.10.3.A] DeepSearchQA reasoning effort scaling. Mean F1 on DeepSearchQA (900 multi-hop web-research questions) at a 980k-token budget, at reasoning efforts from low to max, against average billed cost per task (log scale). Claude Opus 5 costs are billed API actuals; comparison-model costs are billed actuals where available, cache-hit estimates otherwise.

**[图 8.10.3.A] DeepSearchQA 推理努力扩展。** 在 98 万 token 预算下，DeepSearchQA（900 个多跳网络研究问题）的平均 F1 随推理努力从低到最高的变化，对应每任务平均计费成本（对数尺度）。Claude Opus 5 的成本为 API 实际计费；比较模型的成本在可用时为实际计费，否则为缓存命中估计。


### <span id="page-160-0"></span>8.10.4 DRACO
### **<span id="page-160-0"></span>8.10.4 DRACO**

Deep Research Accuracy, Completeness, and Objectivity (DRACO<sup>21</sup>) is a deep research benchmark from Perplexity that aims to evaluate how well models perform at the type of complex research questions that real users would ask. DRACO consists of 100 curated tasks derived from real user queries across a variety of domains. The questions are graded using expert written rubrics that cover four categories: factual accuracy, breadth and depth of analysis, presentation quality, and citation quality.

**深度研究准确性、完整性和客观性（DRACO<sup>21</sup>）是来自 Perplexity 的深度研究基准，旨在评估模型在真实用户会提出的复杂研究问题上的表现。DRACO 由 100 个精心策划的任务组成，这些任务源自各个领域真实用户的查询。问题使用专家编写的评分标准进行评分，涵盖四个类别：事实准确性、分析的广度和深度、呈现质量和引用质量。**

We evaluated Claude models with web search, web fetch, programmatic tool calling, code execution and a 1M token limit.

**我们使用网页搜索、网页获取、编程式工具调用、代码执行和 100 万 token 限制来评估 Claude 模型。**

<sup>&</sup>lt;sup>21</sup> Zhong, J., et al. (2026). DRACO: a cross-domain benchmark for Deep Research Accuracy, Completeness, and Objectivity. arXiv:2602.11685. <a href="https://arxiv.org/abs/2602.11685">https://arxiv.org/abs/2602.11685</a>

### **Grading methodology**
### **评分方法**

The original DRACO paper uses Gemini 3 Pro, which is no longer available, as the primary judge model. For our evaluations, we used Opus 4.6 to grade responses against the per-task rubrics using the same binary MET/UNMET verdicts, aggregated into a normalized score per the paper's §4.2 formula. We follow the paper's protocol of five independent grading runs per response and report the mean. Our judge prompt is taken from the paper's [Appendix](https://arxiv.org/abs/2602.11685) C.5. The paper's Appendix A shows judge choice can shift absolute scores by 10–25 points while preserving system ordering, so our scores are not directly comparable to the paper's headline numbers.

**原始 DRACO 论文使用已不再可用的 Gemini 3 Pro 作为主要评判模型。在我们的评估中，我们使用 Opus 4.6 根据每任务的评分标准对回复进行评分，使用相同的二元 MET/UNMET 判定，并根据论文 §4.2 公式汇总为标准化分数。我们遵循论文的方案，对每个回复进行五次独立评分并报告平均值。我们的评判提示取自论文的[附录](https://arxiv.org/abs/2602.11685) C.5。论文的附录 A 显示评判者的选择可以将绝对分数偏移 10-25 分，同时保持系统排序，因此我们的分数不能直接与论文的标题数字进行比较。**

Aside from the change in the judge model, the only other difference from the original paper is that we instructed the model to write its complete final report to a file in its execution environment and grade only that file's contents, rather than grading the full agent transcript; this isolates the deliverable from intermediate tool output. Earlier Claude evaluations marked the report span with <result> tags instead; at high reasoning effort, models occasionally omitted the tags, causing complete reports to score as empty. The file-based protocol removes that dependency, and control runs showed it recovers those losses without otherwise affecting scores.

**除了更改评判模型外，与原始论文的唯一其他区别是我们指示模型将其完整的最终报告写入执行环境中的文件，并仅对该文件的内容进行评分，而不是对完整的智能体转录进行评分；这将交付物与中间工具输出隔离开来。早期的 Claude 评估使用 <result> 标签标记报告范围；在高推理努力下，模型偶尔会省略标签，导致完整的报告被评分为空。基于文件的协议消除了这种依赖，对照运行表明它可以恢复这些损失而不会以其他方式影响分数。**

![](_page_161_Figure_4.jpeg)

**[Figure 8.10.4.A] DRACO reasoning-effort scaling**. Normalized score on DRACO (agentic data analysis) at a 980k-token budget, at reasoning efforts from low to max, against average billed cost per task (log scale). Claude

**[图 8.10.4.A] DRACO 推理努力扩展**。在 98 万 token 预算下，DRACO（智能体化数据分析）的标准化分数随推理努力从低到最高的变化，对应每任务平均计费成本（对数尺度）。Claude**

Opus 5 costs are billed API actuals; comparison-model costs are billed actuals where available, cache-hit estimates otherwise.

**Opus 5 的成本为 API 实际计费；比较模型的成本在可用时为实际计费，否则为缓存命中估计。**

## <span id="page-162-0"></span>8.11 Multi-Agent
## **<span id="page-162-0"></span>8.11 多智能体**

We evaluated Claude Opus 5 in a variety of multi-agent configurations. In these setups, several instances of the model collaborate on a single task. Below, we highlight our results across two benchmarks: BrowseComp (§8.11.1) and ProgramBench (§8.11.2), and describe the harnesses we tested (§8.11.3) and the measurement methodology (§8.11.4).

**我们在多种多智能体配置中评估了 Claude Opus 5。在这些设置中，模型的多个实例协作完成单个任务。下面，我们重点介绍在两个基准上的结果：BrowseComp（§8.11.1）和 ProgramBench（§8.11.2），并描述我们测试的工具包（§8.11.3）和测量方法（§8.11.4）。**

### <span id="page-162-1"></span>8.11.1 Multi-Agent BrowseComp
### **<span id="page-162-1"></span>8.11.1 多智能体 BrowseComp**

BrowseComp tests an agent's ability to find hard-to-locate information on the open web. We ran multi-agent BrowseComp using the two harness types described in [Section](#page-166-0) 8.11.3 and analyzed the results using the methodology described in [Section](#page-167-0) 8.11.4. Figure 8.11.1.A and Figure 8.11.1.B present multi-agent BrowseComp results alongside single-agent ones. Here are some key findings:

**BrowseComp 测试智能体在开放网络上查找难以定位信息的能力。我们使用[第](#page-166-0) 8.11.3 节中描述的两种工具包类型运行多智能体 BrowseComp，并使用[第](#page-167-0) 8.11.4 节中描述的方法分析结果。图 8.11.1.A 和图 8.11.1.B 展示了多智能体 BrowseComp 结果与单智能体结果的对比。以下是一些关键发现：**

![](_page_162_Figure_5.jpeg)

**[Figure 8.11.1.A] Accuracy vs. latency for BrowseComp across both single-agent and multi-agent configurations.** As described in the methodology section, the scores presented in this chart were gathered on a pre-release configuration of Claude Opus 5, and as a result the single-agent numbers differ slightly from the previous section.

**[图 8.11.1.A] BrowseComp 在单智能体和多智能体配置下的准确率与延迟对比。** 如方法部分所述，此图表中显示的分数是在 Claude Opus 5 的预发布配置上收集的，因此单智能体的数字与上一节略有不同。

**Multi-agent harnesses achieve the highest scores and Pareto-dominate the score-latency frontier.** Every multi-agent variant matches or exceeds the best single-agent variant, with the 10-agent team reaching our highest score of 93.6%, +3.1pp over best single-agent baseline. Latency improves alongside accuracy as agents are added: relative to the single-agent 10M-token baseline, the N-agent team achieves speedups of 5.6×, 5.9× for N=5 and 10 agents respectively, with the async-subagent team also scoring +2.8pp higher than that baseline.

**多智能体工具包达到了最高分数并在分数-延迟前沿上帕累托最优。** 每个多智能体变体都匹配或超过最佳单智能体变体，10 智能体团队达到了我们最高的 93.6% 分数，比最佳单智能体基线高 +3.1 个百分点。随着智能体数量的增加，延迟与准确率同步改善：相对于单智能体 1000 万 token 基线，N 智能体团队分别在 N=5 和 10 个智能体时实现了 5.6 倍和 5.9 倍的加速，异步子智能体团队也比该基线高 +2.8 个百分点。

![](_page_163_Figure_1.jpeg)

**[Figure 8.11.1.B] Accuracy vs. cost for BrowseComp across both single-agent and multi-agent configurations.** As described in the methodology below, the scores presented in this chart were gathered on a pre-release configuration of Claude Opus 5, and as a result the single-agent numbers differ slightly from the previous section.

**[图 8.11.1.B] BrowseComp 在单智能体和多智能体配置下的准确率与成本对比。** 如下面方法部分所述，此图表中显示的分数是在 Claude Opus 5 的预发布配置上收集的，因此单智能体的数字与上一节略有不同。

On the score-cost frontier, multi-agent extends this frontier up and to the right: Figure 8.11.1.B shows cost rising with agent count alongside score, demonstrating that multi-agent configurations can productively absorb additional token budget by distributing work across agents. Taken together, multi-agent harnesses offer a latency–cost trade-off: when latency matters, N-agent team or async subagents can reach a given score faster, at higher cost.

**在分数-成本前沿上，多智能体将该前沿向上和向右扩展：图 8.11.1.B 显示成本随智能体数量与分数同步上升，表明多智能体配置可以通过在智能体之间分配工作来有效地吸收额外的 token 预算。综合来看，多智能体工具包提供了延迟-成本的权衡：当延迟很重要时，N 智能体团队或异步子智能体可以以更高的成本更快达到给定分数。**

### <span id="page-164-0"></span>8.11.2 Multi-Agent ProgramBench
### **<span id="page-164-0"></span>8.11.2 多智能体 ProgramBench**

ProgramBench 22 is an agentic benchmark of 200 program-reconstruction tasks. Given only a binary compiled from an open-source project and that project's documentation, the agent must rebuild a codebase that reproduces the original program's behavior without using internet access or decompilation tools. Single-agent results were presented in [Section](#page-154-1) 8.9.1; we present the multi-agent ProgramBench results in this section.

**ProgramBench 22 是一个包含 200 个程序重建任务的智能体化基准。仅给定从开源项目编译的二进制文件和该项目的文档，智能体必须在不使用互联网访问或反编译工具的情况下重建一个能复现原程序行为的代码库。单智能体结果在[第](#page-154-1) 8.9.1 节中介绍；本节介绍多智能体 ProgramBench 结果。**

We evaluated the 5-agent team and async-subagents harnesses on ProgramBench against a single-agent baseline, with the same per-agent 1M-token limit. As outlined in [Section](#page-154-1) 8.9.1, we exclude the 34 tasks whose reference binary scores below 0.9 on the hidden test suite, leaving 166 "golden" tasks. We grade at a series of intermediate snapshots and use the resulting per-task trajectories of score, latency, and tokens to construct the cumulative curves in Figures 8.10.2.A and 8.10.2.B.

**我们在 ProgramBench 上评估了 5 智能体团队和异步子智能体工具包，与单智能体基线进行对比，每个智能体的 token 限制均为 100 万。如[第](#page-154-1) 8.9.1 节所述，我们排除了 34 个参考二进制文件在隐藏测试集上得分低于 0.9 的任务，保留了 166 个"黄金"任务。我们在一系列中间快照处进行评分，并使用由此产生的每任务分数、延迟和 token 轨迹来构建图 8.10.2.A 和 8.10.2.B 中的累积曲线。**

<sup>22</sup> Yang, J., et al. (2026). ProgramBench: Can language models rebuild programs from scratch? arXiv:2605.03546. https://arxiv.org/abs/2605.03546

![](_page_165_Figure_1.jpeg)

**[Figure 8.11.2.A] Score vs. latency for the full set of 166 "golden" ProgramBench tasks.** A point on the curve reads as the average fraction of hidden tests passed if every problem were stopped at that number of seconds. Shaded regions give the 95% confidence interval, computed from score variance across the tasks. The shaded band fades as problems finish their runs: the fainter the band, the fewer problems are still contributing data at that point on the curve. As described in the methodology section, the scores presented in this chart were gathered on a pre-release configuration of Claude Opus 5.

**[图 8.11.2.A] 全部 166 个"黄金" ProgramBench 任务的分数与延迟对比。** 曲线上的一个点可以解读为：如果每个问题都在该秒数时停止，隐藏测试的平均通过率。阴影区域给出了 95% 置信区间，根据各任务之间的分数方差计算。随着问题完成运行，阴影带逐渐淡化：带越淡，在该曲线点上贡献数据的问题就越少。如方法部分所述，此图表中显示的分数是在 Claude Opus 5 的预发布配置上收集的。**

From Figure 8.11.2.A, on the full golden set, both 5-Agent Team and Async Subagents show latency improvement at the same score compared to single-agent. In particular, the 5-agent team achieves a 2.2x latency improvement over the single-agent to reach the same score of 0.6. The async-subagent curve largely sits between the two, improving on the single agent but by a smaller margin than the 5-agent team, before taking the lead to get the highest final score.

**从图 8.11.2.A 可以看出，在完整的黄金集上，5 智能体团队和异步子智能体在相同分数下都比单智能体显示出延迟改善。特别是，5 智能体团队在达到相同 0.6 分数时比单智能体实现了 2.2 倍的延迟改善。异步子智能体曲线大致位于两者之间，改进了单智能体但幅度小于 5 智能体团队，随后取得领先以获得最高的最终分数。**

![](_page_166_Figure_1.jpeg)

**[Figure 8.11.2.B] Score vs. tokens for the full set of 166 "golden" ProgramBench tasks.** A point on the curve reads as the average fraction of hidden tests passed if every problem were stopped at this amount of token usage. Shaded regions give the 95% confidence interval, computed from score variance across the tasks. The shaded band fades as problems finish their runs: the fainter the band, the fewer problems are still contributing data at that point on the curve. As described in the methodology section, the scores presented in this chart were gathered on a pre-release configuration of Claude Opus 5.

**[图 8.11.2.B] 全部 166 个"黄金" ProgramBench 任务的分数与 token 对比。** 曲线上的一个点可以解读为：如果每个问题都在该 token 使用量时停止，隐藏测试的平均通过率。阴影区域给出了 95% 置信区间，根据各任务之间的分数方差计算。随着问题完成运行，阴影带逐渐淡化：带越淡，在该曲线点上贡献数据的问题就越少。如方法部分所述，此图表中显示的分数是在 Claude Opus 5 的预发布配置上收集的。**

Figure 8.11.2.B shows the same latency–cost trade-off described in [Section](#page-162-1) 8.11.1. The latency gain comes from working on the problem concurrently and spending more tokens.

**图 8.11.2.B 显示了[第](#page-162-1) 8.11.1 节中描述的相同延迟-成本权衡。延迟增益来自于并行处理问题和消耗更多 token。**

## <span id="page-166-0"></span>8.11.3 Multi-Agent Harnesses
## **<span id="page-166-0"></span>8.11.3 多智能体工具包**

We evaluated two multi-agent harnesses. Both share a common set of tools: web search, web fetch, programmatic tool calling (code execution and bash) for search tasks, and the bash tool for coding tasks. Every agent has a 1M token limit.

**我们评估了两种多智能体工具包。两者共享一组通用工具：用于搜索任务的网页搜索、网页获取、编程式工具调用（代码执行和 bash），以及用于编码任务的 bash 工具。每个智能体有 100 万 token 的限制。**

**N-agent team**. A team of N=5 or 10 peer agents works on the task concurrently. One agent is designated the lead and is responsible for coordination and submitting the final answer if needed, but all agents have identical tools and all see the full task description. In addition to the task tools, every agent has two messaging tools: Send Message, which delivers a message to one or more teammates (inserted following the recipient's next tool result), and

**N 智能体团队**。由 N=5 或 10 个对等智能体组成的团队并行处理任务。一个智能体被指定为领导者，负责协调和在需要时提交最终答案，但所有智能体拥有相同的工具并都能看到完整的任务描述。除了任务工具外，每个智能体还有两个消息工具：发送消息（Send Message），将消息传递给一个或多个队友（在接收者的下一个工具结果之后插入），以及**

Wait for Message, which blocks sampling until an incoming message arrives. On ProgramBench, each agent works in its own checkout of the task repository and can share code with other agents via Git.

**等待消息（Wait for Message），阻止采样直到收到传入消息。在 ProgramBench 上，每个智能体在自己的任务代码库检出中工作，并可以通过 Git 与其他智能体共享代码。**

This harness is designed to mirror real-world settings in which multiple agents collaborate on a shared task, and to reduce latency by letting peers work in parallel.

**该工具包旨在反映多个智能体在共享任务上协作的真实世界场景，并通过让对等智能体并行工作来减少延迟。**

**Async subagents**. In this harness, we start with a lead agent which can spawn asynchronous, long-lived subagents while retaining direct access to the task tools. The spawning tool returns immediately with a confirmation rather than waiting on subagent execution. Each subagent sees only the instructions provided by the lead, not the original task description, and subagents can message any other agent and the lead. A subagent's final response is delivered to the lead as a message, after which the subagent idles until the lead wakes it with new instructions. Subagents have the task tools and the same communication tools as in the N-agent team (namely Send Message and Wait for Message); the lead additionally has tools to create subagents, delete subagents (freeing concurrency slots), and to check subagent status (working, idle, or terminated). For search tasks, only the lead agent's final submission is graded. There is no cap on the number of subagents that can be spawned.

**异步子智能体**。在此工具包中，我们从一个领导智能体开始，它可以生成异步的、长期运行的子智能体，同时保留对任务工具的直接访问。生成工具立即返回确认而不是等待子智能体执行。每个子智能体只看到领导提供的指令，而非原始任务描述，子智能体可以向任何其他智能体和领导发送消息。子智能体的最终回复作为消息传递给领导，之后子智能体闲置直到领导用新指令唤醒它。子智能体拥有任务工具和与 N 智能体团队中相同的通信工具（即发送消息和等待消息）；领导额外拥有创建子智能体、删除子智能体（释放并发槽）和检查子智能体状态（工作中、闲置或已终止）的工具。对于搜索任务，仅对领导智能体的最终提交进行评分。可生成的子智能体数量没有上限。**

### <span id="page-167-0"></span>8.11.4 Evaluation Methodology
### **<span id="page-167-0"></span>8.11.4 评估方法**

We present results that focus on comparing the difference between single- and multi-agent harnesses, including score, latency, token usage, and cost. In particular, token usage is calculated as the total number of tokens consumed across all agents on a task; cost is calculated based on token usage and per-token API pricing, assuming perfect cache hits; and latency is reported as a derived per-task latency rather than raw wall-clock time. We divide each agent's input and output token counts by fixed reference prefill and decode rates, add its measured tool-execution time, and subsequently take the maximum of all agent latencies. This isolates the structural latency of the harness (e.g., how much sequential model work and tool time it requires) from serving-side variance (e.g., batching, queuing, hardware), so harnesses are compared on equal footing.

**我们呈现的结果侧重于比较单智能体和多智能体工具包之间的差异，包括分数、延迟、token 使用量和成本。特别是，token 使用量计算为一个任务上所有智能体消耗的 token 总数；成本基于 token 使用量和每 token API 定价计算，假设完美缓存命中；延迟报告为推导的每任务延迟而非原始挂钟时间。我们将每个智能体的输入和输出 token 数除以固定的参考预填充和解码速率，加上其测量的工具执行时间，随后取所有智能体延迟的最大值。这将工具包的结构性延迟（例如需要多少顺序模型工作和工具时间）与服务端方差（例如批处理、排队、硬件）隔离开来，使工具包在同等条件下进行比较。**

Scores in this section, for both single-agent and multi-agent BrowseComp and ProgramBench, were gathered on a pre-release configuration of Claude Opus 5, with an unreleased effort configuration and without safeguards classifiers. They are helpful for understanding the relative, but not absolute, performance of multi-agent harnesses.

**本节中的分数，包括单智能体和多智能体的 BrowseComp 和 ProgramBench，都是在 Claude Opus 5 的预发布配置上收集的，使用了未发布的努力配置且没有安全分类器。它们有助于理解多智能体工具包的相对（而非绝对）性能。**

BrowseComp runs were scanned after the fact with a verifier Claude and an automated pipeline to identify answer leakage; any problems flagged were counted as incorrect.

**BrowseComp 运行在事后通过验证器 Claude 和自动化管道进行扫描，以识别答案泄露；任何被标记的问题都计为不正确。**

## <span id="page-168-0"></span>8.12 Multimodal
## **<span id="page-168-0"></span>8.12 多模态**

We evaluated Claude Opus 5's multimodal capabilities on four benchmarks drawn from real-world, agentic tasks that reflect how models are deployed in professional settings: complex chart reasoning (Chartography), CAD generation from multi-view renders (BenchCAD Vision2Code), agentic computer-use (OSWorld 2.0), and professional document understanding (GDP.pdf).

**我们在四个源自真实世界智能体化任务的基准上评估了 Claude Opus 5 的多模态能力，这些任务反映了模型在专业环境中的部署方式：复杂图表推理（Chartography）、从多视图渲染生成 CAD（BenchCAD Vision2Code）、智能体化计算机使用（OSWorld 2.0）和专业文档理解（GDP.pdf）。**

Claude Opus 5 demonstrates multimodal capabilities which scale with test-time compute. On Chartography and GDP.pdf, Claude Opus 5 bridges the gap between Claude Opus 4.8 and Claude Mythos 5, offering much greater cost-performance at lower effort levels. On BenchCAD Vision2Code and OSWorld 2.0, Claude Opus 5 is Pareto-dominant over Claude Mythos 5 on the score-cost frontier when given tools to crop, analyze, and verify visual inputs and outputs, and to interact with GUIs, respectively.

**Claude Opus 5 展示了随测试时计算扩展的多模态能力。在 Chartography 和 GDP.pdf 上，Claude Opus 5 弥合了 Claude Opus 4.8 和 Claude Mythos 5 之间的差距，在较低努力级别下提供了更高的性价比。在 BenchCAD Vision2Code 和 OSWorld 2.0 上，当配备裁剪、分析和验证视觉输入输出的工具以及与 GUI 交互的工具时，Claude Opus 5 在分数-成本前沿上帕累托优于 Claude Mythos 5。**

Indeed, we find that agentic tool-use is generally a more cost-effective method of scaling test-time compute than adaptive thinking by itself. On both Chartography and BenchCAD Vision2Code, Claude Opus 5 achieved significantly higher scores at the same or lower cost when given both adaptive thinking and a standard set of tools, compared to when the model is given adaptive thinking alone.

**事实上，我们发现智能体化工具使用通常比单独的自适应思考更具成本效益的测试时计算扩展方法。在 Chartography 和 BenchCAD Vision2Code 上，当同时提供自适应思考和标准工具集时，Claude Opus 5 在相同或更低的成本下取得了显著更高的分数，而仅提供自适应思考时则不然。**

### <span id="page-168-1"></span>8.12.1 Chartography
### **<span id="page-168-1"></span>8.12.1 Chartography**

Chartography 23 is a chart understanding benchmark from Surge AI covering a set of 100 specialized chart types rarely evaluated in existing benchmarks. These include Kaplan–Meier charts, candlestick charts, contour maps, wind rose diagrams, Sankey diagrams, Bode plots, and 3D surface plots. Because different chart types can be read to different degrees of precision, each answer is graded against an acceptable range set by experts for that specific chart, rather than a single fixed tolerance.

**Chartography 23 是来自 Surge AI 的图表理解基准，涵盖 100 种在现有基准中很少被评估的专业图表类型。这些包括 Kaplan-Meier 图、K 线图、等高线图、风玫瑰图、桑基图、伯德图和三维曲面图。由于不同类型的图表可以读取到不同的精度，每个答案都根据专家为该特定图表设定的可接受范围进行评分，而非单一的固定容差。**

The model is configured with adaptive thinking and max effort enabled in all runs, both with and without tools. When evaluated with tools, the model is provided a container—with the image file and standard libraries installed—and an image cropping tool. Our internal grading implementation of Chartography matches the tasks and expert-determined acceptable answer ranges in the official [r](https://github.com/surge-ai/chartography)epository. 24

**模型在所有运行中均配置了自适应思考和最高努力，包括使用和不使用工具。在使用工具进行评估时，模型被提供一个容器——安装了图像文件和标准库——以及一个图像裁剪工具。我们对 Chartography 的内部评分实现与官方[代码库](https://github.com/surge-ai/chartography)中的任务和专家确定的可接受答案范围一致。24**

<sup>23</sup> Surge AI (2026). Chartography: A benchmark for professional chart understanding. Surge AI. <https://surgehq.ai/blog/chartography>

<sup>24</sup> Surge AI (2026). Chartography [Code repository]. GitHub. <https://github.com/surge-ai/chartography>

Claude Opus 5 achieved a score of 29.6% without tools and 83.0% with tools. Claude Opus 4.8 scored 17.0% and 75.0%, while Claude Mythos 5 achieved scores of 36.0% and 85.2%, respectively.

**Claude Opus 5 不使用工具得分 29.6%，使用工具得分 83.0%。Claude Opus 4.8 分别得分 17.0% 和 75.0%，而 Claude Mythos 5 分别达到 36.0% 和 85.2%。**

![](_page_169_Figure_2.jpeg)

**[Figure 8.12.1.A] Chartography scores.** Claude models are evaluated with adaptive thinking and max effort, with and without tools. Scores are averaged over five runs. Shown with 95% CI. \*Gemini 3.5 Flash and GPT-5.6 Sol scores as publicly reported by Surge AI, evaluated without tools.

**[图 8.12.1.A] Chartography 得分。** Claude 模型在自适应思考和最高努力下进行评估，使用和不使用工具。分数为五次运行的平均值。显示 95% 置信区间。\*Gemini 3.5 Flash 和 GPT-5.6 Sol 的分数由 Surge AI 公开报告，在不使用工具的情况下评估。

Claude Opus 5 achieves similar performance as Claude Mythos 5 at max effort and with tools, but Claude Opus 5 both extends and Pareto-dominates the score-cost frontier on Chartography at lower effort levels. In fact, we find that leveraging the models' agentic coding capabilities to manipulate, analyze, and crop images can be significantly more cost-effective than simply enabling adaptive thinking.

**Claude Opus 5 在最高努力和使用工具时达到了与 Claude Mythos 5 相似的性能，但 Claude Opus 5 在较低努力级别下既扩展又帕累托优于 Chartography 的分数-成本前沿。事实上，我们发现利用模型的智能体化编码能力来操作、分析和裁剪图像比单纯启用自适应思考更具成本效益。**

![](_page_170_Figure_1.jpeg)

**[Figure 8.12.1.B] Chartography scores.** Models are evaluated with adaptive thinking at various effort levels, with and without tools. We use the effort parameter to adjust the amount of test-time compute spent. Scores are averaged over five runs at each effort level. Shown with 95% CI.

**[图 8.12.1.B] Chartography 得分。** 模型在各种努力级别下使用自适应思考进行评估，使用和不使用工具。我们使用努力参数来调整测试时花费的计算量。分数为每个努力级别下五次运行的平均值。显示 95% 置信区间。

### <span id="page-170-0"></span>8.12.2 BenchCAD
### **<span id="page-170-0"></span>8.12.2 BenchCAD**

BenchCAD 25 is a benchmark for programmatic CAD reasoning built from 17,900 execution-verified CadQuery programs spanning 106 industrial part families, roughly half of which are anchored to real ISO, DIN, EN, ASME, and IEC specification tables. The benchmark decomposes CAD capability into four matched tasks; we report results on the Vision2Code task which requires models to generate CadQuery code from multi-view renders.

**BenchCAD 25 是一个用于编程式 CAD 推理的基准，由 17,900 个经过执行验证的 CadQuery 程序构建，涵盖 106 个工业零件族，其中大约一半锚定于真实的 ISO、DIN、EN、ASME 和 IEC 规格表。该基准将 CAD 能力分解为四个匹配的任务；我们报告 Vision2Code 任务的结果，该任务要求模型从多视图渲染生成 CadQuery 代码。**

Our internal implementation of BenchCAD matches the original reference implementation except for two minor modifications. <sup>26</sup> First, we corrected a typo in the reference system prompt which swapped all four camera positions in the rendered views provided to the model. Second, we updated the grading to accept raw shapes in addition to Workplanes. On

**我们对 BenchCAD 的内部实现与原始参考实现一致，仅有两处小的修改。<sup>26</sup> 首先，我们纠正了参考系统提示中的一个拼写错误，该错误将提供给模型的渲染视图中的四个摄像头位置全部调换了。其次，我们更新了评分以接受原始形状以及 Workplane。在**

<sup>25</sup> Zhang, H., et al. (2026). BenchCAD: A comprehensive, industry-standard benchmark for programmatic CAD. arXiv:2605.10865. <https://arxiv.org/abs/2605.10865>

<sup>26</sup> Zhang, H., et al. (2026). BenchCAD [Code repository]. GitHub. <https://github.com/BenchCAD/BenchCAD-main>

models like GPT-5.5, we noticed raw shapes would error out due to this stylistic difference in output, but otherwise equivalent geometry. Both changes have already been merged into the reference repository in GitHub.

**像 GPT-5.5 这样的模型上，我们注意到原始形状会因这种输出风格差异而报错，但几何形状实际上是等效的。这两处更改已合并到 GitHub 的参考代码库中。**

The model is configured with adaptive thinking and max effort enabled in all runs, both with and without tools. When evaluated with tools, the model was provided with a container—with the image files and standard libraries installed—and an image cropping tool. We evaluate the model on a random 1,000 file subset of the published 17,900 Vision2Code files, which we have historically found to be indicative of scores on the full set within a 0.01 voxel IoU margin. We report voxel IoU scores averaged over five runs.

**模型在所有运行中均配置了自适应思考和最高努力，包括使用和不使用工具。在使用工具进行评估时，模型被提供一个容器——安装了图像文件和标准库——以及一个图像裁剪工具。我们在已发布的 17,900 个 Vision2Code 文件中随机抽取 1,000 个文件的子集上评估模型，我们在历史上发现该子集能代表完整集合在 0.01 体素 IoU 误差范围内的分数。我们报告五次运行的平均体素 IoU 分数。**

On the 1,000-file subset of BenchCAD Vision2Code, Claude Opus 5 achieved a voxel IoU score of 0.366 without tools and a score of 0.821 with tools. Claude Opus 4.8 achieved scores of 0.277 and 0.521, and Claude Mythos 5 scored 0.378 and 0.678, respectively.

**在 BenchCAD Vision2Code 的 1,000 文件子集上，Claude Opus 5 不使用工具的体素 IoU 分数为 0.366，使用工具为 0.821。Claude Opus 4.8 分别达到 0.277 和 0.521，Claude Mythos 5 分别达到 0.378 和 0.678。**

![](_page_171_Figure_4.jpeg)

**[Figure 8.12.2.A] BenchCAD Vision2Code subset scores.** Claude models are evaluated with adaptive thinking and max effort, with and without tools. Scores are averaged over five runs and shown with 95% CI. \*GPT-5.6 Sol scores as publicly reported by OpenAI, evaluated on the full 17,900 files.

**[图 8.12.2.A] BenchCAD Vision2Code 子集得分。** Claude 模型在自适应思考和最高努力下进行评估，使用和不使用工具。分数为五次运行的平均值，显示 95% 置信区间。\*GPT-5.6 Sol 的分数由 OpenAI 公开报告，在完整的 17,900 个文件上评估。

Increasingly, Claude models' performance on this evaluation scales substantially with test-time compute, in particular when the models are equipped with tools that enable visual verification of intermediate outputs—not just adaptive thinking. Indeed when

**Claude 模型在此评估上的性能越来越显著地随测试时计算扩展，特别是当模型配备了能够进行中间输出视觉验证的工具时——而不仅仅是自适应思考。事实上，当**

provided with tools, Claude Opus 5 surpassed Claude Mythos 5 on BenchCAD Vision2Code by a large margin, in particular at higher effort levels.

**提供工具时，Claude Opus 5 在 BenchCAD Vision2Code 上以较大优势超过了 Claude Mythos 5，特别是在更高的努力级别下。**

![](_page_172_Figure_2.jpeg)

**[Figure 8.12.2.B] BenchCAD Vision2Code subset scores.** Models are evaluated with adaptive thinking at various effort levels, with and without tools. We use the effort parameter to adjust the amount of test-time compute spent. Scores are averaged over five runs at each effort level. Shown with 95% CI.

**[图 8.12.2.B] BenchCAD Vision2Code 子集得分。** 模型在各种努力级别下使用自适应思考进行评估，使用和不使用工具。我们使用努力参数来调整测试时花费的计算量。分数为每个努力级别下五次运行的平均值。显示 95% 置信区间。
