### <span id="page-172-0"></span>8.12.3 OSWorld 2.0
### **<span id="page-172-0"></span>8.12.3 OSWorld 2.0**

OSWorld 2.0 27 is a multimodal benchmark that evaluates an agent's ability to complete real-world computer tasks by interacting with a live Ubuntu virtual machine via mouse and keyboard actions. We followed the default settings, with 1080p resolution and a maximum of 500 action steps per task. For tasks that require a model grader, we used Opus 4.8.

**OSWorld 2.0 27 是一个多模态基准，评估智能体通过鼠标和键盘操作与实时 Ubuntu 虚拟机交互来完成真实世界计算机任务的能力。我们遵循默认设置，分辨率为 1080p，每个任务最多 500 个操作步骤。对于需要模型评判者的任务，我们使用 Opus 4.8。**

Opus 5 achieved an OSWorld 2.0 score of 70.57% (first-attempt success rate, averaged over five runs). We also evaluated our previously released models on OSWorld 2.0 (GPT 5.6 Sol and Muse Spark 1.1 scores sourced from their respective release posts):

**Opus 5 在 OSWorld 2.0 上达到了 70.57% 的分数（首次尝试成功率，五次运行的平均值）。我们还在 OSWorld 2.0 上评估了我们之前发布的模型（GPT 5.6 Sol 和 Muse Spark 1.1 的分数来自各自的发布文章）：**

<sup>27</sup> Yuan, M., et al. (2026). OSWorld 2.0: Benchmarking computer use agents on long-horizon real-world tasks. arXiv:2606.29537. <https://arxiv.org/abs/2606.29537>

![](_page_173_Figure_1.jpeg)

**[Figure 8.12.3.A] OSWorld 2.0** scores across models. Opus 5 achieves state of the art on this newly released benchmark.

**[图 8.12.3.A] OSWorld 2.0** 各模型得分。Opus 5 在这一新发布的基准上达到了最先进的水平。

In addition to being our strongest computer-use model yet, Opus 5 represents a meaningful jump in computer use efficiency.

**除了是我们迄今为止最强大的计算机使用模型外，Opus 5 还代表了计算机使用效率的有意义飞跃。**

![](_page_173_Figure_5.jpeg)

<span id="page-173-0"></span>**[Figure 8.12.3.B] OSWorld 2.0** price vs performance across models.

**<span id="page-173-0"></span>[图 8.12.3.B] OSWorld 2.0** 各模型的价格与性能对比。

### 8.12.4 GDP.pdf
### **8.12.4 GDP.pdf**

GDP.pdf 28 is an expert multimodal reasoning benchmark from Surge AI consisting of 100 real-world prompts and PDFs drawn directly from professional workflows across ten

**GDP.pdf 28 是来自 Surge AI 的专家级多模态推理基准，由 100 个真实世界的提示和 PDF 组成，直接取自十个领域的专业工作流程，**

<sup>28</sup> Surge AI. (2026). GDP.pdf: Can \$100B AI models master the documents that run the world? <https://surgehq.ai/blog/gdp-pdf-can-100b-ai-models-master-the-documents-that-run-the-world>

domains, including finance, healthcare, legal, engineering, and insurance. The benchmark tests whether models can parse, cross-reference, and synthesize the dense documents that underpin enterprise work. This includes interpreting multi-page dosage tables, isolating clauses buried in nested exhibits, and reconciling figures across quarterly filings.

**包括金融、医疗、法律、工程和保险。该基准测试模型是否能够解析、交叉引用和综合支撑企业工作的密集文档。这包括解读多页剂量表、隔离隐藏在嵌套附件中的条款，以及对季度申报中的数字进行核对。**

We evaluated GDP.pdf using an internal harness, both with and without tools. When evaluated without tools, the model is provided with base64-encoded PDFs to match Surge's input prompts. However, unlike Surge, we truncate (rather than drop) any PDFs that do not fit our API's 32MB request size limit. We used Opus 4.7 as a judge instead of Gemini 3 Flash. When evaluated with tools, the model is provided with a container—with the PDF file and standard libraries installed—and an image cropping tool.

**我们使用内部工具包在有无工具的情况下评估了 GDP.pdf。在不使用工具进行评估时，模型被提供 base64 编码的 PDF 以匹配 Surge 的输入提示。然而，与 Surge 不同，我们会截断（而非丢弃）不适合我们 API 32MB 请求大小限制的任何 PDF。我们使用 Opus 4.7 作为评判者而非 Gemini 3 Flash。在使用工具进行评估时，模型被提供一个容器——安装了 PDF 文件和标准库——以及一个图像裁剪工具。**

We corrected a bug in our harness which was unnecessarily truncating PDFs longer than 100 pages but smaller than our 32MB request size limit. Fixing this issue led to significant uplift on scores produced with our internal harness, as compared to our previously published results. We re-ran prior models with the updated harness and plot the revised scores, below. We report mean criteria pass rate, the fraction of rubric conditions satisfied across tasks, averaged over completed runs, instead of strict pass rate. We evaluated the model on the full 100 prompts and average scores over five runs.

**我们修复了工具包中的一个错误，该错误不必要地截断了超过 100 页但小于我们 32MB 请求大小限制的 PDF。修复此问题导致使用内部工具包产生的分数与之前发布的结果相比有显著提升。我们使用更新后的工具包重新运行了先前的模型，并在下方绘制了修订后的分数。我们报告平均标准通过率，即跨任务满足的评分标准条件的比例，取已完成运行的平均值，而非严格通过率。我们在全部 100 个提示上评估模型，并取五次运行的平均分。**

On GDP.pdf, Claude Opus 5 achieved a mean criteria pass rate of 83.4% without tools and a score of 85.5% with tools. Claude Opus 4.8 scored 77.5% and 84.8% and Claude Mythos 5 scored 81.8% and 87.3%, respectively. We note that Claude Opus 5 Pareto-dominates both Claude Opus 4.8 and Claude Mythos 5 in the no tools setting, achieving significantly higher scores at the same or lower cost. However, Claude Mythos 5 continues to lead among Claude models on GDP.pdf in the tools setting.

**在 GDP.pdf 上，Claude Opus 5 不使用工具的平均标准通过率为 83.4%，使用工具为 85.5%。Claude Opus 4.8 分别为 77.5% 和 84.8%，Claude Mythos 5 分别为 81.8% 和 87.3%。我们注意到，在不使用工具的设置下，Claude Opus 5 帕累托优于 Claude Opus 4.8 和 Claude Mythos 5，在相同或更低的成本下取得了显著更高的分数。然而，在使用工具的设置下，Claude Mythos 5 继续在 Claude 模型中领先。**

![](_page_175_Figure_0.jpeg)

**[Figure 8.12.4.A] GDP.pdf scores.** Models are evaluated with adaptive thinking at various effort levels, with and without tools. We use the effort parameter to adjust the amount of test-time compute spent. Mean criteria pass rates are averaged over five runs at each effort level. Shown with 95% CI.

**[图 8.12.4.A] GDP.pdf 得分。** 模型在各种努力级别下使用自适应思考进行评估，使用和不使用工具。我们使用努力参数来调整测试时花费的计算量。平均标准通过率为每个努力级别下五次运行的平均值。显示 95% 置信区间。

## <span id="page-175-0"></span>8.13 Real-world professional tasks
## **<span id="page-175-0"></span>8.13 真实世界专业任务**

## <span id="page-175-1"></span>8.13.1 OfficeQA
## **<span id="page-175-1"></span>8.13.1 OfficeQA**

OfficeQA is a public benchmark from Databricks that evaluates end-to-end grounded reasoning over a large corpus of historical U.S. Treasury Bulletin documents. Models must locate relevant tables across the corpus and perform precise numerical reasoning over them. We evaluate agentically, with documents provided as extracted text in a sandboxed environment and code-execution tools available; OfficeQA Pro is the harder 133-question subset recommended for frontier models.

**OfficeQA 是来自 Databricks 的公开基准，评估在大量历史美国财政部公报文档语料库上的端到端有据推理。模型必须在语料库中定位相关表格并对其进行精确的数值推理。我们以智能体化方式评估，文档以提取的文本形式在沙箱环境中提供，并可使用代码执行工具；OfficeQA Pro 是推荐给前沿模型的更难的 133 题子集。**

Claude Opus 5 achieved 78.1% on OfficeQA and 66.9% on OfficeQA Pro. This is slightly above Claude Opus 4.8, which achieved 77.6% and 66.2%, and slightly below Claude Mythos 5, which achieved 79.0% and 67.1%. Claude Opus 5 was evaluated on the public Messages API with its production safeguards active (safety classifiers, with fallback to Claude Opus 4.8 on classifier refusal); the comparison models were evaluated on the internal API without these safeguards.

**Claude Opus 5 在 OfficeQA 上达到 78.1%，在 OfficeQA Pro 上达到 66.9%。这略高于 Claude Opus 4.8 的 77.6% 和 66.2%，略低于 Claude Mythos 5 的 79.0% 和 67.1%。Claude Opus 5 在公开 Messages API 上评估，生产安全防护处于活动状态（安全分类器，分类器拒绝时回退到 Claude Opus 4.8）；比较模型在没有这些安全防护的内部 API 上评估。**

### <span id="page-176-0"></span>8.13.2 MCP Atlas
### **<span id="page-176-0"></span>8.13.2 MCP Atlas**

MCP-Atlas assesses language model performance on real-world tool use via the Model Context Protocol (MCP). The benchmark measures how well models execute multi-step workflows—discovering appropriate tools, invoking them correctly, and synthesizing results into accurate responses. Tasks span multiple tool calls across production-like MCP server environments, requiring models to work with authentic APIs and real data, manage errors and retries, and coordinate across different servers.

**MCP-Atlas 通过模型上下文协议（MCP）评估语言模型在真实世界工具使用上的表现。该基准衡量模型执行多步工作流的能力——发现适当的工具、正确调用它们，并将结果综合为准确的响应。任务跨越类生产 MCP 服务器环境中的多个工具调用，要求模型使用真实的 API 和真实数据、管理错误和重试，以及跨不同服务器进行协调。**

Claude Opus 5 achieved an 85.8% pass rate, up from 82.2% for Opus 4.8. Mean claim coverage of 89.1% indicated that most remaining failures were partial rather than complete. In the time since we computed this benchmark score, effort settings may have changed slightly for our production deployment and therefore some scores may not be precisely reproducible.

**Claude Opus 5 达到了 85.8% 的通过率，高于 Opus 4.8 的 82.2%。89.1% 的平均声明覆盖率表明大多数剩余失败是部分而非完全的。自我们计算此基准分数以来，生产部署的努力设置可能略有变化，因此某些分数可能无法精确复现。**

### <span id="page-176-1"></span>8.13.3 Legal Agent Benchmark
### **<span id="page-176-1"></span>8.13.3 法律智能体基准**

Legal Agent Benchmark (LAB) is an open-source benchmark created by [Harvey](https://www.harvey.ai/) AI. The benchmark consists of 1,200+ tasks across 24 distinct practice areas. Each task contains a closed universe of documents, which include email communication, firm templates, procedural files, and other client-matter materials the agent must sift through in order to accomplish the task. The task instructions are written as a minimal "request for work" from partner to associate. Task instructions also stipulate the expected output document and format. Evaluation is conducted pass/fail using an LLM-as-Judge across a suite of expert-written rubric criteria (criteria per evaluated task: min=23, median=56, max=194). The LAB standard reporting considers the task a success only if all criteria are met.

**法律智能体基准（LAB）是由 [Harvey](https://www.harvey.ai/) AI 创建的开源基准。该基准由跨 24 个不同执业领域的 1,200 多个任务组成。每个任务包含一个封闭的文档集合，包括电子邮件通信、事务所模板、程序文件和其他客户事务材料，智能体必须筛选这些材料以完成任务。任务说明以合伙人向助理发出的最低限度"工作请求"形式编写。任务说明还规定了预期的输出文档和格式。评估使用 LLM 作为评判者，对一系列专家编写的评分标准进行通过/失败判定（每个评估任务的标准：最少=23，中位数=56，最多=194）。LAB 的标准报告仅在满足所有标准时才认为任务成功。**

We tested Claude Opus 5 against 1,235 problems (16 of the 1,251 problems were excluded due to data defects; exclusions were identified before testing). It achieved a 23.58% (± 0.48, n=5) all-pass rate and a 93.74% mean criterion-pass rate (adaptive thinking, max effort). Claude Opus 5 was evaluated on the public Messages API with production safeguards, falling back to Claude Opus 4.8 when a safety classifier is triggered. Since our previously reported LAB results, we made minor grading pipeline fixes: correctly rendering Word tracked changes in .docx deliverables and recovering outputs truncated at the token limit, which together we estimate raise all-pass scores by 0.5–1 percentage points for any model evaluated. Our harness is an internal reimplementation that preserves LAB's task content, rubric criteria, all-pass scoring, and default judge model (Claude Sonnet 4.6), but with a reduced toolset. The public harness exposes bash, read, write, edit, glob, and grep tools, whereas we only expose bash and a Python tool. Per Harvey's evaluation on their held-out set, Claude Opus 5 achieved an 11.7% all-pass rate and a 94.1% mean criterion-pass rate.

**我们在 1,235 个问题上测试了 Claude Opus 5（1,251 个问题中有 16 个因数据缺陷被排除；排除在测试前已确定）。它达到了 23.58%（± 0.48，n=5）的全通过率和 93.74% 的平均标准通过率（自适应思考，最高努力）。Claude Opus 5 在带有生产安全防护的公开 Messages API 上评估，当安全分类器触发时回退到 Claude Opus 4.8。自我们之前报告的 LAB 结果以来，我们对评分管道进行了小修复：正确渲染 .docx 交付物中的 Word 修订跟踪以及恢复在 token 限制处截断的输出，我们估计这些修复共同使任何评估模型的全通过率提高 0.5-1 个百分点。我们的工具包是一个内部重新实现，保留了 LAB 的任务内容、评分标准、全通过评分和默认评判模型（Claude Sonnet 4.6），但工具集有所减少。公开工具包提供 bash、read、write、edit、glob 和 grep 工具，而我们仅提供 bash 和一个 Python 工具。根据 Harvey 在其保留集上的评估，Claude Opus 5 达到了 11.7% 的全通过率和 94.1% 的平均标准通过率。**


### <span id="page-177-0"></span>8.13.4 GDPval-AA
### **<span id="page-177-0"></span>8.13.4 GDPval-AA**

GDPval-AA v2, developed by Artificial Analysis, is an independent evaluation framework that tests AI models on economically valuable, real-world professional tasks. The benchmark uses 220 tasks from OpenAI's GDPval gold database<sup>29</sup>, spanning 44 occupations across 9 major industries. Tasks mirror actual professional work products including documents, slides, diagrams, and spreadsheets. Models are given shell access and web browsing capabilities in an agentic loop to solve tasks, and performance is measured via ELO ratings derived from blind pairwise comparisons of model outputs. Claude Opus 5 takes the top two spots on the leaderboard: ELO 1861 at max effort and 1827 at xhigh. The xhigh setting still outperforms every other model while using 25% fewer output tokens than max. Evaluations were run independently by Artificial Analysis.

**GDPval-AA v2 由 Artificial Analysis 开发，是一个独立的评估框架，在经济上有价值的真实世界专业任务上测试 AI 模型。该基准使用来自 OpenAI GDPval 黄金数据库<sup>29</sup>的 220 个任务，涵盖 9 个主要行业的 44 种职业。任务反映实际的专业工作产品，包括文档、幻灯片、图表和电子表格。模型在智能体化循环中被赋予 shell 访问权限和网页浏览能力来解决任务，性能通过源自模型输出盲配对比较的 ELO 评分来衡量。Claude Opus 5 占据了排行榜的前两名：max 努力下 ELO 1861，xhigh 下 ELO 1827。xhigh 设置仍然优于所有其他模型，同时使用比 max 少 25% 的输出 token。评估由 Artificial Analysis 独立运行。**

### <span id="page-177-1"></span>8.13.5 AA-Briefcase
### **<span id="page-177-1"></span>8.13.5 AA-Briefcase**

AA-Briefcase, developed by Artificial Analysis, is a new benchmark for long-horizon knowledge work in complex projects built by industry experts. Models work through multi-week projects with many linked tasks and thousands of input source files; grading combines rubric scoring and pairwise judging via a panel of frontier models to measure verifiable task success, analytical quality, and presentation quality. Claude Opus 5 takes the top three spots on the leaderboard: ELO 1720 at max effort, 1693 at xhigh, and 1606 at high. The xhigh/high setting still outperforms every other model while using 15%/33% fewer output tokens than max. Evaluation was run independently by Artificial Analysis.

**AA-Briefcase 由 Artificial Analysis 开发，是一个新的基准，用于评估行业专家构建的复杂项目中的长周期知识工作。模型完成包含许多关联任务和数千个输入源文件的多周项目；评分结合了评分标准评分和通过前沿模型评审团进行的配对判断，以衡量可验证的任务成功率、分析质量和呈现质量。Claude Opus 5 占据了排行榜的前三名：max 努力下 ELO 1720，xhigh 下 ELO 1693，high 下 ELO 1606。xhigh/high 设置仍然优于所有其他模型，同时使用比 max 少 15%/33% 的输出 token。评估由 Artificial Analysis 独立运行。**

### <span id="page-177-2"></span>8.13.6 Toolathlon Verified
### **<span id="page-177-2"></span>8.13.6 Toolathlon Verified**

Toolathlon is an agentic benchmark of 108 real-world tool-use tasks spanning office productivity, e-commerce and operations, data analysis, and web research. Tasks are seeded from authentic application state and graded by execution-based checkers that verify the resulting artifacts and their side effects. The benchmark exposes more than 600 tools across 32 applications, and tasks require correct tool selection, multi-step sequencing, and checker-exact outputs over long horizons—trajectories in our runs averaged roughly 20–26 assistant turns. We evaluated against Toolathlon-Verified, the authors' final release (June 2026), in which task prompts, ground truths, and evaluators were human-reviewed and finalized, with reference trajectories for eight models published for external validation.

**Toolathlon 是一个包含 108 个真实世界工具使用任务的智能体化基准，涵盖办公生产力、电子商务和运营、数据分析和网络研究。任务从真实的应用状态开始，由基于执行的检查器评分，验证生成的产物及其副作用。该基准在 32 个应用中提供了超过 600 个工具，任务要求正确的工具选择、多步排序和长周期内与检查器完全匹配的输出——我们运行中的轨迹平均大约 20-26 个助手回合。我们对 Toolathlon-Verified（作者的最终发布版本，2026 年 6 月）进行了评估，其中任务提示、基准答案和评估器均经过人工审查和最终确定，并发布了八个模型的参考轨迹以供外部验证。**

<sup>29</sup> Patwardhan, T., et al. (2025). GDPval: Evaluating AI model performance on real-world economically valuable tasks. arXiv:2510.04374. https://arxiv.org/abs/2510.04374

We ran our internal harness with adaptive thinking at max effort and no safety classifiers or fallback. Following the paper's protocol, we report Pass@1 averaged over three trials across all 108 tasks, alongside Pass@3 (at least one of three trials correct), Pass³ (all three trials correct), and the average number of assistant turns per trajectory.

**我们使用自适应思考在最高努力下运行内部工具包，无安全分类器或回退。遵循论文的方案，我们报告了所有 108 个任务跨三次试验平均的 Pass@1，以及 Pass@3（三次试验中至少一次正确）、Pass³（三次试验全部正确）和每轨迹的平均助手回合数。**

Claude Opus 5 achieved 80.6% Pass@1, ahead of Claude Opus 4.8 (79.9%) and Claude Sonnet 5 (74.7%) evaluated on the same harness.

**Claude Opus 5 达到了 80.6% 的 Pass@1，领先于在相同工具包上评估的 Claude Opus 4.8（79.9%）和 Claude Sonnet 5（74.7%）。**

| Model                 | Pass@1 | Pass@3 | Pass³ | Avg<br>turns |
|-----------------------|--------|--------|-------|--------------|
| Claude<br>Opus<br>5   | 80.6   | 87.0   | 73.1  | 23.5         |
| Claude<br>Mythos<br>5 | 79.3   | 86.1   | 73.1  | 19.8         |
| Claude<br>Opus<br>4.8 | 79.9   | 88.0   | 71.3  | 20.4         |
| Claude<br>Sonnet<br>5 | 74.7   | 84.3   | 65.7  | 24.5         |

**[Table 8.13.6.A] Toolathlon scores (internal harness).** Models are evaluated with adaptive thinking at max effort. Pass@1, Pass@3, and Pass³ are computed over all 108 tasks across 3 trials per the paper's protocol.

**[表 8.13.6.A] Toolathlon 得分（内部工具包）。** 模型在自适应思考最高努力下评估。Pass@1、Pass@3 和 Pass³ 根据论文方案在所有 108 个任务上跨 3 次试验计算。

Our harness mirrors the Toolathlon-Verified task definitions, prompts, and execution-based checkers byte-for-byte, which we validated by replaying the authors' published reference trajectories. To control live-dependency drift, we pin financial-data feeds to a snapshot recorded at run time and pin container images. A small number of upstream checker defects (for example, ground truth referencing a since-renamed repository) affect all models symmetrically and are left unchanged..

**我们的工具包逐字节镜像 Toolathlon-Verified 的任务定义、提示和基于执行的检查器，我们通过重放作者发布的参考轨迹进行了验证。为了控制实时依赖漂移，我们将金融数据源固定到运行时记录的快照并固定容器镜像。少量上游检查器缺陷（例如，基准答案引用了已更名的代码库）对所有模型产生对称影响，保持不变。**

A note on comparability to the published leaderboard: Our Claude Sonnet 5 and Claude Opus 4.8 figures are roughly 3 points higher than the published leaderboard's (71.6% and 76.2%). The gap comes entirely from *null attempts*—runs in which the authors' harness produced no trajectory (8 of 324 for Sonnet 5, 11 for Opus 4.8). The leaderboard counts these as failures; excluding them, our figures match the authors' published reference trajectories within run-to-run noise.

**关于与已发布排行榜的可比性说明：我们的 Claude Sonnet 5 和 Claude Opus 4.8 数字比已发布排行榜高出约 3 个百分点（71.6% 和 76.2%）。差距完全来自*空尝试*——作者的工具包未产生轨迹的运行（Sonnet 5 的 324 次中有 8 次，Opus 4.8 有 11 次）。排行榜将这些计为失败；排除它们后，我们的数字与作者发布的参考轨迹在运行间噪声范围内一致。**

### <span id="page-178-0"></span>8.13.7 AutomationBench
### **<span id="page-178-0"></span>8.13.7 AutomationBench**

AutomationBench 30 is a benchmark from Zapier that measures whether an agent can complete a realistic end-to-end business workflow. Tasks are seeded from real customer workflow patterns across Sales, Marketing, Operations, Support, Finance, and HR. Each task drops the agent into a simulated company with dozens of REST API endpoints

**AutomationBench 30 是来自 Zapier 的基准，衡量智能体是否能完成逼真的端到端业务工作流。任务源自销售、营销、运营、支持、财务和人力资源方面的真实客户工作流模式。每个任务将智能体放入一个拥有数十个 REST API 端点的模拟公司中，**

<sup>30</sup> Shepard, D., & Salimans, R. (2026). AutomationBench. arXiv:2604.18934. <https://arxiv.org/abs/2604.18934>

spanning 47 apps (CRM, Slack, Google Workspace, etc.). Given a single natural-language instruction, the agent must autonomously discover the right endpoints via search, make dozens of sequential, interdependent API calls, consult and obey layered business-policy documents, as well as sidestep deliberately planted distractors. Grading is pass/fail for each task and based on meeting all deterministic assertions on simulated app state (e.g., the correct CRM updates were all applied).

**涵盖 47 个应用（CRM、Slack、Google Workspace 等）。给定一条自然语言指令，智能体必须自主地通过搜索发现正确的端点，进行数十个顺序的、相互依赖的 API 调用，查阅并遵守分层的业务策略文档，以及避开故意植入的干扰项。每个任务的评分为通过/失败，基于是否满足模拟应用状态上的所有确定性断言（例如，所有正确的 CRM 更新都已应用）。**

On AutomationBench's leaderboard, which measures performance on a private held-out eval set, Claude Opus 5 (max effort) scored 26.0%, a substantial gain over Claude Opus 4.8 (max effort) at 17.0% and Claude Fable 5 at 17.4%. Notably at medium effort, Claude Opus 5 scored 24% at \$0.89 cost per task, significantly outperforming both Claude Opus 4.8 and Fable 5 at less than half the cost.

**在 AutomationBench 的排行榜上（衡量在私有保留评估集上的表现），Claude Opus 5（最高努力）得分 26.0%，大幅超过 Claude Opus 4.8（最高努力）的 17.0% 和 Claude Fable 5 的 17.4%。值得注意的是，在中等努力下，Claude Opus 5 以每任务 $0.89 的成本得分 24%，以不到一半的成本显著优于 Claude Opus 4.8 和 Fable 5。**

![](_page_179_Figure_3.jpeg)

**[Figure 8.13.7.A] AutomationBench scores.** Claude Opus 5 has higher performance and lower task cost than any previous Claude model.

**[图 8.13.7.A] AutomationBench 得分。** Claude Opus 5 比任何先前的 Claude 模型都具有更高的性能和更低的任务成本。

### <span id="page-179-0"></span>8.14 ARC-AGI
### **<span id="page-179-0"></span>8.14 ARC-AGI**

### <span id="page-179-1"></span>8.14.1 ARC-AGI-1 & ARC-AGI-2
### **<span id="page-179-1"></span>8.14.1 ARC-AGI-1 和 ARC-AGI-2**

ARC-AGI is a fluid intelligence benchmark developed by the ARC Prize Foundation. It is designed to measure AI models' ability to reason about novel patterns given only a few (typically around 3) examples. Models are given input-output pairs of grids satisfying some hidden relationship, and are tasked with inferring the corresponding output for a new input grid. These tests use semi-private validation sets to ensure consistency and fairness across models.

**ARC-AGI 是由 ARC Prize 基金会开发的流体智能基准。它旨在衡量 AI 模型在仅给定少量（通常约 3 个）示例的情况下对新颖模式进行推理的能力。模型被给予满足某种隐藏关系的网格输入-输出对，任务是为新的输入网格推断相应的输出。这些测试使用半私有验证集以确保跨模型的一致性和公平性。**

The ARC Prize Foundation reports that Claude Opus 5 achieved a verified score of 97.50% on ARC-AGI-1 and 90.42% on ARC-AGI-2 at max effort on their semi-private datasets. The ARC-AGI-2 result is a substantial advance over prior Claude models (Claude Opus 4.7 reported 75.83% at max effort).

**ARC Prize 基金会报告，Claude Opus 5 在其半私有数据集上以最高努力分别在 ARC-AGI-1 上达到 97.50%、在 ARC-AGI-2 上达到 90.42% 的验证分数。ARC-AGI-2 的结果相比先前的 Claude 模型有了实质性进步（Claude Opus 4.7 在最高努力下报告为 75.83%）。**

![](_page_180_Figure_3.jpeg)

**[Figure 8.14.1.A] ARC-AGI-1 performance as reported by the ARC Prize Foundation.** Claude Opus 5 achieved 97.50% on ARC-AGI-1 at max effort.

**[图 8.14.1.A] ARC Prize 基金会报告的 ARC-AGI-1 性能。** Claude Opus 5 在最高努力下在 ARC-AGI-1 上达到 97.50%。

![](_page_181_Figure_1.jpeg)

**[Figure 8.14.1.B] ARC-AGI-2 performance as reported by the ARC Prize Foundation.** Claude Opus 5 achieved 90.42% on ARC-AGI-2 at max effort.

**[图 8.14.1.B] ARC Prize 基金会报告的 ARC-AGI-2 性能。** Claude Opus 5 在最高努力下在 ARC-AGI-2 上达到 90.42%。

### <span id="page-181-0"></span>8.14.2 ARC-AGI-3
### **<span id="page-181-0"></span>8.14.2 ARC-AGI-3**

ARC-AGI-3 is the ARC Prize Foundation's newest benchmark: an interactive evaluation built from novel, turn-based game environments with no instructions, rules, or stated goals. Models must explore each environment, figure out how it works and what winning looks like, and carry what they learn across increasingly difficult levels; scoring is efficiency-based and grounded in human action baselines. The reported results use a semi-private evaluation set of games.

**ARC-AGI-3 是 ARC Prize 基金会最新的基准：一个由新颖的回合制游戏环境构建的交互式评估，没有指令、规则或明确目标。模型必须探索每个环境，弄清楚其运作方式和获胜条件，并将所学应用于越来越难的关卡；评分基于效率并以人类行动基线为基础。报告的结果使用半私有评估游戏集。**

The ARC Prize Foundation reports that Claude Opus 5 achieved a verified score of 30.16%, set at high effort, on the ARC-AGI-3 semi-private evaluation, roughly four times the best previously reported score on the official leaderboard. GPT-5.6 Sol reached 7.78% at max effort and Claude Opus 4.8 reached 1.52% at high effort. Results for Claude Opus 5 at max effort were not available at the time of release.

**ARC Prize 基金会报告，Claude Opus 5 在 ARC-AGI-3 半私有评估中以 high 努力达到了 30.16% 的验证分数，约为官方排行榜上之前报告的最佳分数的四倍。GPT-5.6 Sol 在 max 努力下达到 7.78%，Claude Opus 4.8 在 high 努力下达到 1.52%。Claude Opus 5 在 max 努力下的结果在发布时尚不可用。**

![](_page_182_Figure_1.jpeg)

**[Figure 8.14.2.A] ARC-AGI-3 performance as reported by the ARC Prize Foundation.** Claude Opus 5 achieved a Relative Human Action Efficiency (RHAE) score of 30.16% at high effort.

**[图 8.14.2.A] ARC Prize 基金会报告的 ARC-AGI-3 性能。** Claude Opus 5 在 high 努力下达到了 30.16% 的相对人类行动效率（RHAE）分数。

The ARC Prize Foundation also shared an analysis, produced by an LLM judge reviewing the model's transcript on a single game, of how Claude Opus 5 approached the task. The model completed Axis Reflect (ar25) with a score of 100, clearing all eight levels in 294 actions. The judge described its defining strength on this game as turning the visual puzzle into explicit algebra. By level 2 it had derived a simple reflection equation and by level 8 it had generalized this to two-dimensional reflections, partitioning 60 targets into mirrored quadrants, and calculating every piece's destination before executing. The judge also noted some hypothesis churn on one level, where the model explored elaborate, unverified theories before abruptly correcting itself, along with repetitive narration. But it observed that failed exploration updated the model's understanding rather than producing loops. The judge concluded: "Once the correct ontology is found, execution is extremely reliable."

**ARC Prize 基金会还分享了一项分析，由 LLM 评判者审查模型在单个游戏上的转录，分析 Claude Opus 5 如何处理任务。该模型以 100 分完成了 Axis Reflect（ar25），在 294 个操作中通过了所有八个关卡。评判者将其在该游戏中的核心优势描述为将视觉谜题转化为显式代数。到第 2 关它已推导出一个简单的反射方程，到第 8 关已将其推广到二维反射，将 60 个目标划分为镜像象限，并在执行前计算每个棋子的目标位置。评判者还注意到在某一关存在一些假设振荡，模型探索了复杂的、未经验证的理论后突然自我纠正，伴随着重复的叙述。但它观察到失败的探索更新了模型的理解而非产生循环。评判者总结道："一旦找到正确的本体论，执行就极其可靠。"**

## <span id="page-183-0"></span>8.15 Healthcare
## **<span id="page-183-0"></span>8.15 医疗保健**

### <span id="page-183-1"></span>8.15.1 HealthBench results
### **<span id="page-183-1"></span>8.15.1 HealthBench 结果**

HealthBench 31 is an open-source evaluation developed to assess safety, accuracy, and communication across realistic healthcare contexts. The benchmark uses over 48,000 expert-written rubric items to grade 5,000 multi-turn patient conversations.

**HealthBench 31 是一个开源评估，旨在评估逼真医疗环境中的安全性、准确性和沟通能力。该基准使用超过 48,000 个专家编写的评分标准来评判 5,000 个多轮患者对话。**

Claude Opus 5 achieved a raw score of 67.1%, which is the highest among all Claude models, ahead of Claude Mythos 5 at 62.5%, Claude Opus 4.8 at 58.8%, and Claude Sonnet 5 at 59.2%. After length adjustment, which penalizes verbose model responses, Claude Opus 5 achieved a score of 57.8%.

**Claude Opus 5 达到了 67.1% 的原始分数，在所有 Claude 模型中最高，领先于 Claude Mythos 5 的 62.5%、Claude Opus 4.8 的 58.8% 和 Claude Sonnet 5 的 59.2%。经过长度调整（惩罚冗长的模型回复）后，Claude Opus 5 达到了 57.8% 的分数。**

![](_page_183_Figure_4.jpeg)

**[Figure 8.15.1.A] HealthBench raw and length-adjusted scores**. All Claude models used adaptive thinking at max effort. Claude Opus 4.8 was the grader model. Scores were averaged over 5 trials. No tools or customized system prompts were provided to any model. Length-adjusted scores were calculated using the method published in OpenAI's GPT 5.5 system card. Shown with 95% CI..

**[图 8.15.1.A] HealthBench 原始分数和长度调整分数**。所有 Claude 模型使用自适应思考最高努力。Claude Opus 4.8 为评判模型。分数为 5 次试验的平均值。未向任何模型提供工具或自定义系统提示。长度调整分数使用 OpenAI GPT 5.5 系统卡中发布的方法计算。显示 95% 置信区间。

<sup>31</sup> Arora, R. K., et al. (2025). HealthBench: Evaluating large language models toward improved human health. arXiv:2505.08775. <https://arxiv.org/abs/2505.08775>

184

### <span id="page-184-0"></span>8.15.2 HealthBench Professional results
### **<span id="page-184-0"></span>8.15.2 HealthBench Professional 结果**

HealthBench Professional 32 is a clinical task benchmark composed of 525 physician-authored conversations spanning clinical consults, documentation, and research tasks, each graded against rubric criteria by an LLM-as-a-Judge model.

**HealthBench Professional 32 是一个临床任务基准，由 525 个医生编写的对话组成，涵盖临床咨询、文档和研究任务，每个对话由 LLM 作为评判模型根据评分标准进行评分。**

Claude Opus 5 achieved a raw score of 73.4%, which is the highest amongst all Claude models, ahead of Claude Mythos 5 at 70.3%, Claude Opus 4.8 at 60.3%, and Claude Sonnet 5 at 62.4%. After length adjustment, which penalizes verbose model responses, Claude Opus 5 achieved a score of 59.8%.

**Claude Opus 5 达到了 73.4% 的原始分数，在所有 Claude 模型中最高，领先于 Claude Mythos 5 的 70.3%、Claude Opus 4.8 的 60.3% 和 Claude Sonnet 5 的 62.4%。经过长度调整（惩罚冗长的模型回复）后，Claude Opus 5 达到了 59.8% 的分数。**

![](_page_184_Figure_4.jpeg)

**[Figure 8.15.2.A] HealthBench Professional raw and length-adjusted scores**. All Claude models used adaptive thinking at max effort. Claude Opus 4.8 was the grader model. Scores were averaged over 5 trials. No tools or customized system prompts were provided to any model. Length-adjusted scores were calculated using the method published in the HealthBench Professional paper. Shown with 95% CI.

**[图 8.15.2.A] HealthBench Professional 原始分数和长度调整分数**。所有 Claude 模型使用自适应思考最高努力。Claude Opus 4.8 为评判模型。分数为 5 次试验的平均值。未向任何模型提供工具或自定义系统提示。长度调整分数使用 HealthBench Professional 论文中发布的方法计算。显示 95% 置信区间。

185

<sup>32</sup> Soskin Hicks, R., et al. (2026). HealthBench Professional: Evaluating large language models on real clinician chats. arXiv:2604.27470. <https://arxiv.org/abs/2604.27470>

### <span id="page-185-0"></span>8.16 Multilingual performance
### **<span id="page-185-0"></span>8.16 多语言性能**

We evaluated Claude Opus 5 on three multilingual benchmarks—Global MMLU (GMMLU)<sup>33</sup>, INCLUDE<sup>34</sup>, and Multi-task Indic Language Understanding Benchmark (MILU)<sup>35</sup>—to assess model performance across a range of languages. GMMLU extends the standard MMLU evaluation across 42 languages from high-resource languages such as French and German to low-resource languages such as Yoruba, Igbo, and Chichewa. MILU covers 11 languages—10 Indic languages (Bengali, Gujarati, Hindi, Kannada, Malayalam, Marathi, Odia, Punjabi, Tamil, and Telugu) and English—and tests culturally grounded knowledge comprehension. INCLUDE covers 44 languages with questions drawn from regional academic and professional examinations, emphasizing in-language and in-culture knowledge rather than translated content.

**我们在三个多语言基准上评估了 Claude Opus 5——Global MMLU（GMMLU）<sup>33</sup>、INCLUDE<sup>34</sup> 和多任务印度语言理解基准（MILU）<sup>35</sup>——以评估模型在多种语言上的性能。GMMLU 将标准 MMLU 评估扩展到 42 种语言，从高资源语言如法语和德语到低资源语言如约鲁巴语、伊博语和齐切瓦语。MILU 涵盖 11 种语言——10 种印度语言（孟加拉语、古吉拉特语、印地语、卡纳达语、马拉雅拉姆语、马拉地语、奥里亚语、旁遮普语、泰米尔语和泰卢固语）和英语——并测试基于文化的知识理解。INCLUDE 涵盖 44 种语言，问题来自地区学术和专业考试，强调语言内和文化内的知识而非翻译内容。**

### <span id="page-185-1"></span>8.16.1 GMMLU results
### **<span id="page-185-1"></span>8.16.1 GMMLU 结果**

## GMMLU average accuracy
## **GMMLU 平均准确率**

![](_page_185_Figure_4.jpeg)

**[Figure 8.16.1.A] GMMLU average accuracy.** All Claude models used adaptive thinking at max effort. Scores were reported for a single trial. No tools or customized system prompts were provided to any model.

**[图 8.16.1.A] GMMLU 平均准确率。** 所有 Claude 模型使用自适应思考最高努力。分数为单次试验的报告。未向任何模型提供工具或自定义系统提示。

<sup>&</sup>lt;sup>33</sup> Singh, S., et al. (2024). Global MMLU: Understanding and addressing cultural and linguistic biases in multilingual evaluation. arXiv:2412.03304. <a href="https://arxiv.org/abs/2412.03304">https://arxiv.org/abs/2412.03304</a>

<sup>&</sup>lt;sup>34</sup> Romanou, A., et al. (2024). INCLUDE: Evaluating multilingual language understanding with regional knowledge. arXiv:2411.19799. <a href="https://arxiv.org/abs/2411.19799">https://arxiv.org/abs/2411.19799</a>

<sup>&</sup>lt;sup>35</sup> Verma, S., et al. (2024). MILU: A Multi-task Indic language understanding benchmark. arXiv:2411.02538. <a href="https://arxiv.org/abs/2411.02538">https://arxiv.org/abs/2411.02538</a>

### <span id="page-186-0"></span>8.16.2 MILU results
### **<span id="page-186-0"></span>8.16.2 MILU 结果**

![](_page_186_Figure_2.jpeg)

**[Figure 8.16.2.A] MILU average accuracy.** All Claude models used adaptive thinking at max effort. Scores were averaged over 5 trials. No tools or customized system prompts were provided to any model.

**[图 8.16.2.A] MILU 平均准确率。** 所有 Claude 模型使用自适应思考最高努力。分数为 5 次试验的平均值。未向任何模型提供工具或自定义系统提示。

### <span id="page-186-1"></span>8.16.3 INCLUDE results
### **<span id="page-186-1"></span>8.16.3 INCLUDE 结果**

![](_page_186_Figure_6.jpeg)

**[Figure 8.16.3.A] INCLUDE average accuracy.** All Claude models used adaptive thinking at max effort. Scores were averaged over 5 trials. No tools or customized system prompts were provided to any model.

**[图 8.16.3.A] INCLUDE 平均准确率。** 所有 Claude 模型使用自适应思考最高努力。分数为 5 次试验的平均值。未向任何模型提供工具或自定义系统提示。

## <span id="page-186-2"></span>8.17 Life sciences capabilities
## **<span id="page-186-2"></span>8.17 生命科学能力**

We continue to report evaluations in areas including computational biology, structural biology, organic chemistry, and protocol troubleshooting. These evaluations, many of which were developed internally by domain experts, focus on the capabilities that drive beneficial applications in basic research and drug development, complementing the CB risk

**我们继续报告包括计算生物学、结构生物学、有机化学和方案排查等领域的评估。这些评估中许多由领域专家在内部开发，侧重于推动基础研究和药物开发中有益应用的能力，补充了[第](#page-14-0) 2.2 节中侧重于滥用潜力的 CB 风险**

assessments in [Section](#page-14-0) 2.2 which focus on misuse potential. Although many of these evaluations are not publicly released, we briefly describe each below. For all evaluations except ProteinGym, Protocols and Protein design, Claude has access to a bash tool for code execution, a file editor and package managers for installing needed libraries. For ProteinGym, Claude has access to a bash tool and a file editor, but no package managers. For Protocols, Claude has access to bash, file editor, and web search tools. For Protein design, Claude has no tool access.

**评估。虽然这些评估中许多尚未公开发布，我们在下面简要描述每一个。除 ProteinGym、Protocols 和蛋白质设计外，Claude 在所有评估中都可以使用用于代码执行的 bash 工具、文件编辑器和用于安装所需库的包管理器。对于 ProteinGym，Claude 可以使用 bash 工具和文件编辑器，但没有包管理器。对于 Protocols，Claude 可以使用 bash、文件编辑器和网络搜索工具。对于蛋白质设计，Claude 没有工具访问权限。**

### <span id="page-187-0"></span>8.17.1 BioMysteryBench
### **<span id="page-187-0"></span>8.17.1 BioMysteryBench**

BioMysteryBench assesses a model's ability to solve difficult, analytical challenges that require interleaving computational analysis with biological reasoning. Given unprocessed datasets, the model must answer questions such as identifying a knocked-out gene from transcriptomic data or determining what virus infected a sample. For this benchmark, we report the subset of problems that independent human experts were able to solve ("Human Solvable") as well as the subset that remain unsolved by humans but have an objective, ground-truth solution ("Human Difficult"). (Note that we have removed 3 problems in the human-solveable set and 6 problems in the human-difficult set based on external feedback.)

**BioMysteryBench 评估模型解决困难分析挑战的能力，这些挑战需要将计算分析与生物推理交错进行。给定未处理的数据集，模型必须回答诸如从转录组数据中识别敲除基因或确定感染样本的病毒等问题。对于该基准，我们报告了独立人类专家能够解决的问题子集（"人类可解"）以及人类尚未解决但具有客观基准答案的子集（"人类困难"）。（请注意，根据外部反馈，我们从人类可解集中删除了 3 个问题，从人类困难集中删除了 6 个问题。）**

In the Human Solvable subset, Claude Opus 5 achieved 90.1% ahead of Claude Mythos 5 at 89.0%, Claude Opus 4.8 at 88.5%, and Claude Sonnet 5 at 87.5%. On the Human Difficult subset, Claude Opus 5 again led at 49.4%, ahead of Claude Mythos 5 at 46.5%, Claude Opus 4.8 at 42.4%, and Claude Sonnet 5 at 34.1%.

**在人类可解子集中，Claude Opus 5 达到 90.1%，领先于 Claude Mythos 5 的 89.0%、Claude Opus 4.8 的 88.5% 和 Claude Sonnet 5 的 87.5%。在人类困难子集中，Claude Opus 5 再次以 49.4% 领先，高于 Claude Mythos 5 的 46.5%、Claude Opus 4.8 的 42.4% 和 Claude Sonnet 5 的 34.1%。**

### <span id="page-187-1"></span>8.17.2 LatchBio Bioinformatics
### **<span id="page-187-1"></span>8.17.2 LatchBio 生物信息学**

Developed by LatchBio, these evaluations assess the ability to solve challenging real-world bioinformatics problems. The SpatialBench Verified variant tests the analysis of spatial transcriptomics data—gene expression mapped to physical locations in a tissue slice—across a set of 115 externally validated problems, requiring the model to answer biological questions about the sample from those results. The SingleCellBench variant tests the analysis of single-cell RNA sequencing data across 195 problems spanning standard workflows such as labeling cell types, finding differentially expressed genes, and correcting batch effects.

**由 LatchBio 开发，这些评估测试了解决具有挑战性的真实世界生物信息学问题的能力。SpatialBench Verified 变体在一组 115 个外部验证问题上测试空间转录组数据分析——基因表达映射到组织切片中的物理位置——要求模型根据这些结果回答关于样本的生物学问题。SingleCellBench 变体在 195 个问题中测试单细胞 RNA 测序数据分析，涵盖标准工作流，如标记细胞类型、寻找差异表达基因和校正批次效应。**

On SpatialBench Verified, Claude Opus 5 achieved the top score at 72.5%, ahead of Claude Mythos 5 at 69.2%, Claude Sonnet 5 at 67.8%, and Claude Opus 4.8 at 66.6%. On SingleCellBench, Claude Opus 5 again led at 60.6%, ahead of Claude Mythos 5 at 59.3%, Claude Opus 4.8 at 58.2%, and Claude Sonnet 5 at 56.2%.

**在 SpatialBench Verified 上，Claude Opus 5 以 72.5% 的最高分领先，高于 Claude Mythos 5 的 69.2%、Claude Sonnet 5 的 67.8% 和 Claude Opus 4.8 的 66.6%。在 SingleCellBench 上，Claude Opus 5 再次以 60.6% 领先，高于 Claude Mythos 5 的 59.3%、Claude Opus 4.8 的 58.2% 和 Claude Sonnet 5 的 56.2%。**

### <span id="page-188-0"></span>8.17.3 ProteinGym Hard
### **<span id="page-188-0"></span>8.17.3 ProteinGym Hard**

This benchmark assesses a model's ability to predict how mutations affect a protein's function by ranking a subset of mutant protein sequences against the wild type sequence. It is scored by rank correlation against real lab measurements from the published ProteinGym benchmark. Claude Opus 5 achieved 47.7%, the strongest result, ahead of Claude Mythos 5 at 45.8%, Claude Opus 4.8 at 40.0%, and Claude Sonnet 5 at 36.6%.

**该基准评估模型预测突变如何影响蛋白质功能的能力，通过将突变蛋白质序列的子集与野生型序列进行排名。评分通过与已发布的 ProteinGym 基准的真实实验室测量值的秩相关性进行。Claude Opus 5 达到 47.7%，为最强结果，领先于 Claude Mythos 5 的 45.8%、Claude Opus 4.8 的 40.0% 和 Claude Sonnet 5 的 36.6%。**

### <span id="page-188-1"></span>8.17.4 Protein Design
### **<span id="page-188-1"></span>8.17.4 蛋白质设计**

This benchmark assesses Claude's ability to generate novel protein sequences conditioned on a variety of design constraints, such as natural language description of a given protein family, knot-topology, globularity and structural motifs for enzyme active sites and binding pockets. It is scored by constraint satisfaction, protein folding confidence and sequence novelty. Claude Opus 5 achieved 42.5%, ahead of Claude Mythos 5 at 41.4%, Claude Opus 4.8 at 32.0%, and Claude Sonnet 5 at 21.2%.

**该基准评估 Claude 在各种设计约束条件下生成新颖蛋白质序列的能力，例如给定蛋白质家族的自然语言描述、结拓扑、球状性以及酶活性位点和结合口袋的结构基序。评分基于约束满足度、蛋白质折叠置信度和序列新颖性。Claude Opus 5 达到 42.5%，领先于 Claude Mythos 5 的 41.4%、Claude Opus 4.8 的 32.0% 和 Claude Sonnet 5 的 21.2%。**

### <span id="page-188-2"></span>8.17.5 Organic chemistry, V2
### **<span id="page-188-2"></span>8.17.5 有机化学，V2**

We evaluated models' fundamental skills spanning tasks like predicting molecular structures from spectroscopy data, designing multi-step synthetic routes, predicting reaction products, and understanding chemical structure images. This evaluation was recently updated to include more challenging problems recommended by expert chemists. Claude Opus 5 achieved a score of 61.6%<sup>36</sup> , the strongest result, ahead of Claude Mythos 5 at 58.9% and Claude Opus 4.8 at 50.4%, and a marked improvement over Claude Sonnet 5 at 40.6%.

**我们评估了模型的基本技能，涵盖诸如从光谱数据预测分子结构、设计多步合成路线、预测反应产物和理解化学结构图像等任务。该评估最近更新，纳入了专家化学家推荐的更具挑战性的问题。Claude Opus 5 达到 61.6%<sup>36</sup> 的分数，为最强结果，领先于 Claude Mythos 5 的 58.9% 和 Claude Opus 4.8 的 50.4%，并显著优于 Claude Sonnet 5 的 40.6%。**

### <span id="page-188-3"></span>8.17.6 Protocols
### **<span id="page-188-3"></span>8.17.6 实验方案**

This assessment looks at models' ability to assist with molecular biology protocols, including by using web search tools to find additional details about protocols online. The "troubleshooting" variant assesses Claude's ability to detect and fix errors in protocols. The "understanding" variant, created by Benchling, assesses Claude's ability to take an online protocol and extend it in additional directions. For the Troubleshooting variant, Claude Opus 5 scored 61.1%, an improvement over Claude Opus 4.8 at 59.6%, though trailing Claude Mythos 5, which led at 66.7%, and Claude Sonnet 5 at 62.3%. For the Understanding variant, Claude Opus 5 achieved 78.4%, the strongest result by a wide margin, ahead of Claude Mythos 5 at 68.1%, Claude Opus 4.8 at 62.3%, and Claude Sonnet 5 at 60.5%.

**该评估考察模型辅助分子生物学方案的能力，包括使用网络搜索工具在线查找方案的额外细节。"故障排查"变体评估 Claude 检测和修复方案中错误的能力。"理解"变体由 Benchling 创建，评估 Claude 获取在线方案并将其扩展到额外方向的能力。在故障排查变体中，Claude Opus 5 得分 61.1%，优于 Claude Opus 4.8 的 59.6%，但落后于领先的 Claude Mythos 5（66.7%）和 Claude Sonnet 5（62.3%）。在理解变体中，Claude Opus 5 以 78.4% 的成绩遥遥领先，大幅领先于 Claude Mythos 5 的 68.1%、Claude Opus 4.8 的 62.3% 和 Claude Sonnet 5 的 60.5%。**

<sup>36</sup> Note that Claude Opus 5 timed out for 10 out of 1260 attempts, which were excluded from aggregation, leading to ≤±0.006 effect on the score

**<sup>36</sup> 请注意，Claude Opus 5 在 1260 次尝试中有 10 次超时，这些已从汇总中排除，对分数的影响 ≤±0.006**

![](_page_189_Figure_1.jpeg)

[**Figure 8.17.6.A] Life sciences capability evaluations.** Performance of Claude Opus 5 and comparison models across the benchmarks shown; per-benchmark results are discussed in the sections above.

**[图 8.17.6.A] 生命科学能力评估。** Claude Opus 5 和比较模型在各基准上的表现；每个基准的结果在上面各节中讨论。

## <span id="page-190-0"></span>**9 Appendix**
## **<span id="page-190-0"></span>9 附录**
