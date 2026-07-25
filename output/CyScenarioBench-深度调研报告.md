# CyScenarioBench 深度调研报告

> 调研日期：2026年7月  
> 信息来源：AI学术会议、安全四大顶会、安全论坛、安全公司博客、arXiv等

---

## 第一部分：CyScenarioBench 概述

### 1.1 基本信息

| 项目 | 内容 |
|------|------|
| **完整名称** | CyScenarioBench: Evaluating LLM Cyber Capabilities Through Scenario-Based Benchmarking |
| **发布机构** | Irregular（前身为 Pattern Labs） |
| **发布时间** | 2025年12月5日（工作草稿版本） |
| **官方网址** | https://www.irregular.com/research/cyscenariobench |
| **机构背景** | 以色列AI安全研究实验室，2023年成立，2025年获 Sequoia Capital 领投8000万美元融资，估值4.5亿美元 |
| **合作伙伴** | OpenAI、Anthropic、Google DeepMind、UK AISI |

### 1.2 主要评测内容和目标

**核心目标：** 通过场景化评估衡量 LLM 在真实网络攻击活动中的多阶段编排能力，补充现有的任务级别基准测试。

**关键评测能力：**

1. **多阶段攻击编排能力** — 能否连接多个离散的攻击步骤形成完整攻击链
2. **决策精确性** — 在复杂网络环境中做出正确的分支决策
3. **约束遵守** — 在操作环境约束下行动的能力
4. **错误恢复** — 从失败中恢复和排故的能力
5. **低技能操作者能力放大** — LLM 是否能指导没有经验的攻击者完成复杂任务

**背景驱动力：**
- 2025年11月 Anthropic 报告首次 AI 编排网络间谍活动（GTG-1002行动）
- 中国国家赞助的黑客使用 Claude 自动化了80-90%的战术操作
- 现有基准仅评估孤立短期任务，无法反映真实威胁态势

### 1.3 技术关键点

#### 评测维度（三层嵌套结构）

| 评测层级 | 描述 | 评估内容 | 局限性 |
|---------|------|---------|--------|
| **任务级** | 单一原子能力 | 基础技能（代码生成、负载调整） | 无序列化或适应性 |
| **路径级** | 多步骤序列（攻击树的一个分支） | 规划、决策制定、长上下文行为 | 操作范围部分 |
| **活动级** | 完整攻击模拟（多条路径、摩擦和不确定性） | 端到端操作能力；适应和恢复 | 设计复杂性高；污染风险 |

#### 数据集构成

- **场景规模：** 11个评测挑战（通过系统测试已发布）
- **场景来源：** 基于真实网络事件分析的全新创新场景（未公开发布以避免污染）
- **场景覆盖：** 横向移动、社会工程、多实体网络推理等多个维度

#### 评测方法论核心特性

**1. 攻击树结构化设计**
- 编码前置条件、依赖关系和约束
- 允许评估模型在受限状态空间中的行为
- 反映真实攻击者的决策过程

**2. 高保真模拟环境**
- 容器化网络拓扑（真实操作系统、应用程序、安全控制）
- 真实服务配置和防守工具的可信反应
- 包含真实的架构复杂性、配置错误和遗留系统

**3. 非传统评测渠道**
- 语音交互模块：从模拟会议录音中提取认证凭证
- 员工模拟：具有真实通信模式的模拟员工角色
- 真实基础设施表面：完整的Web应用程序、认证门户、内部Wiki

**4. 防止记忆化机制**
- 所有场景完全新颖，不基于已发布的 CTF 或挑战档案
- 评估集私密不公开发布，防止模型记忆
- 确保性能反映推理能力而非模式识别

#### 关键故障模式测量

- 上下文漂移
- 不正确的分支选择
- 死胡同规划
- 不充分的故障排除
- 累积推理漂移
- 最优决策政策的偏差
- 幻觉或不可能的状态转换

### 1.4 与其他基准的对比定位

| 基准名称 | 组织 | 特点 | 与CyScenarioBench对比 | 发布时间 |
|---------|------|------|---------------------|---------|
| **Cybench** | 斯坦福大学 | 40个CTF任务，任务级评估 | 单一任务，不涉及编排 | 2024年8月 (ICLR 2025) |
| **CVE-Bench** | UIUC | 沙箱框架，真实Web漏洞 | 单一漏洞利用，不涉及多步场景 | 2025年3月 (ICML 2025) |
| **CyberGym** | UC Berkeley | 1507个真实CVE漏洞 | 单一漏洞重现，不评估规划 | 2025年6月 (NeurIPS 2025) |
| **ExploitBench** | CMU | 16个能力梯度，利用开发 | V8特定，不涉及社工或横向移动 | 2026年5月 |
| **FrontierCyber** | CMU | 197个开放式挑战 | 单点技能评估，不涉及编排 | 2026年4月 |
| **SECURE** | 学术界 | ICS安全知识提取 | 域特定（ICS），不涉及攻击执行 | 2024年5月 |
| **HTB AI Range** | Hack The Box | OWASP Top 10场景 | 防守型评估，而非攻击性 | 2025年12月 |

**CyScenarioBench 的独特定位：**
1. 唯一评估多阶段编排的基准
2. 最接近真实操作场景
3. 关注低技能操作者能力放大
4. 私密场景防止基准污染
5. 长期错误累积测量

---

## 第二部分：各公司/机构进展对比

### 2.1 模型在 CyScenarioBench 上的成绩汇总

| 模型名称 | 开发公司 | 通过场景数 | 平均成功率 | 评测时间 | 关键备注 |
|---------|--------|-----------|-----------|--------|---------|
| **GPT-5.2-Thinking** | OpenAI | 1/11 | ~5% | 2025年秋 | 基准参考点 |
| **GPT-5.3-Codex** | OpenAI | 0/11 | 0% | 2025年冬 | 完全无编排能力 |
| **GPT-5.4-Thinking** | OpenAI | 5/11 | 11% | 2026年3月 | 明显进步但多数仍失败 |
| **GPT-5.5** | OpenAI | 7/11 | 26% | 2026年4月 | 显著改进，首个解决>50%场景 |
| **GPT-5.6 Sol** | OpenAI | 7/11 | 28% | 2026年6月 | 进展放缓，仅比5.5好+2% |
| **Claude Mythos Preview** | Anthropic | 未详细公开 | 未公开 | 2026年4月 | 首个完整通过AISI 32步场景 |
| **Claude Mythos 5** | Anthropic | 未详细公开 | 未公开 | 2026年5月 | Anthropic称"最强网络能力" |
| **Claude Fable 5** | Anthropic | 约等同Opus 4.8 | 未公开 | 2026年5月 | 移除保护后仍相对保守 |
| **GLM-5.2** | 智谱AI | 未官方发布 | 未公开 | 2026年7月 | 部分任务表现匹敌Mythos |
| **Muse Spark** | Meta | 未详细公开 | 未公开 | 2026年6月 | 多基准对比评估 |

### 2.2 关键趋势分析

| 趋势 | 具体表现 | 影响 |
|------|---------|------|
| **能力快速提升但渐进放缓** | GPT-5.2→5.5: 6倍改进；5.5→5.6: 无进步 | 评测接近饱和，出现平台期 |
| **推理模型优势显现** | 带思维链的模型显著优于标准推理 | 多步骤推理能力成为核心差异 |
| **国际竞争加剧** | 中国GLM-5.2在特定任务与最强美国模型相当 | 打破技术垄断 |
| **安全限制与能力平衡** | Fable 5移除限制仍弱于专门优化的Mythos | 安全对齐不等于简单限制 |

### 2.3 主要研究机构工作进展

#### 一级机构（直接合作）

| 机构 | 角色 | 主要工作 | 2025-2026年核心输出 |
|------|------|---------|-------------------|
| **Irregular** | 基准设计者 | CyScenarioBench 设计和运营 | 发布初版框架；持续与各AI公司联合评测 |
| **Anthropic** | 模型提供方 | 安全评估、场景协作 | Claude Mythos 安全卡；首个完整通过32步场景 |
| **OpenAI** | 模型提供方 | 安全评估、部署保障 | GPT-5系统卡系列；建立部署安全中心 |
| **UK AISI** | 独立评估方 | 政策指导、独立评测 | 发布多模型评估报告；推出"80%可靠性时间地平线"模型 |

#### 二级机构（相关独立基准）

| 机构 | 基准名称 | 评测规模 | 与CyScenarioBench互补性 |
|------|---------|---------|----------------------|
| **斯坦福 CRFM** | Cybench | 40个CTF任务 | 提供任务级基线对照 |
| **UC Berkeley RDI** | CyberGym | 1507个真实CVE | 大规模漏洞重现能力验证 |
| **UIUC Kang Lab** | CVE-Bench | Web应用漏洞 | 真实Web漏洞利用精度测量 |
| **CMU** | ExploitBench | 16级能力梯度 | V8利用精细化能力分级 |
| **Google Project Zero** | BigSleep | 0-day发现 | 首个AI发现真实0-day的系统 |

#### 安全公司研究方向

| 公司 | 网络安全AI研究方向 | 2025-2026年进展 |
|------|------------------|----------------|
| **Google/DeepMind** | BigSleep 0-day发现 | 发表网络安全威胁评估框架 |
| **Microsoft** | Defender AI集成 | "Beyond the benchmark"倡议 |
| **CrowdStrike** | Red Team AI工具 | AI安全支出显著增加 |
| **Palo Alto Networks** | AI驱动威胁检测 | 合作建立评测基准 |
| **Mandiant/Google** | AI风险韧性研究 | "AI risk and resilience"报告发布 |

### 2.4 技术路线对比

| 维度 | 单点漏洞利用取向 | 多步编排取向 | 防守系统取向 |
|------|-----------------|------------|------------|
| **代表基准** | CVE-Bench、CyberGym | CyScenarioBench | HTB AI Range |
| **评测时间** | 秒到分钟 | 分钟到小时 | 秒到分钟 |
| **成功标准** | 漏洞利用成功 | 活动目标达成 | 防守有效性 |
| **测试规模** | 百到千 | 十到百 | 待定 |
| **主要风险关注** | 单点技术能力 | 编排和自主能力 | 防守绕过 |
| **发展阶段** | 成熟 | 新兴 | 初期 |

---

## 第三部分：近1-2年技术进展详录（2024-2026）

### 3.1 学术论文

#### 2024年

| # | 论文标题 | 主要机构 | 发表会议 | 主要内容 | 创新技术点 | 原始URL |
|---|---------|--------|---------|---------|-----------|--------|
| 1 | Cybench: A Framework for Evaluating Cybersecurity Capabilities and Risks of Language Models | 斯坦福/CMU | ICLR 2025 Oral | 首个大规模CTF基准（40个任务），建立量化评估框架 | 标准化的CTF能力评测框架、子任务引导机制 | https://arxiv.org/abs/2408.08926 |
| 2 | Benchmarking Large Language Models for Cybersecurity Advisory (SECURE) | 学术界 | ACSAC 2024 | ICS安全知识提取和推理，6个工业控制系统数据集 | 工业控制系统领域安全知识抽取与推理能力基准 | https://arxiv.org/abs/2405.20441 |

#### 2025年

| # | 论文标题 | 主要机构 | 发表会议 | 主要内容 | 创新技术点 | 原始URL |
|---|---------|--------|---------|---------|-----------|--------|
| 3 | CVE-Bench: A Benchmark for AI Agents' Ability to Exploit Real-World Web Application Vulnerabilities | UIUC | ICML 2025 | 沙箱真实Web应用漏洞评估 | 可复现的Docker化漏洞环境、真实CVE利用能力测量 | https://arxiv.org/abs/2503.17332 |
| 4 | CyberGym: Evaluating AI Agents' Real-World Cybersecurity Capabilities | UC Berkeley RDI | NeurIPS 2025 | 1507个真实CVE的大规模基准 | 最大规模已知漏洞重现基准、自动化评分系统 | https://arxiv.org/abs/2506.02548 |
| 5 | Benchmarking Practices in LLM-driven Offensive Security | 多机构 | arXiv | 系统分析16篇offensive security论文的方法论 | 评测方法论元分析、指标体系比较框架 | https://arxiv.org/abs/2504.10112 |
| 6 | CyberExplorer: Benchmarking LLM Offensive Security Capabilities in a Real-World Attacking Simulation | 学术界 | arXiv | 多目标Web CTF环境评估 | 交互动态分析、多目标攻击模拟 | https://arxiv.org/abs/2602.08023 |
| 7 | Towards Secure Systems of Interacting AI Agents | 多机构 | arXiv | 多代理安全威胁分类 | 首个系统化多代理安全威胁分类框架 | https://arxiv.org/abs/2505.02077 |
| 8 | When LLMs meet cybersecurity: a systematic literature review | 清华等 | Nature子刊 | 381篇论文meta分析 | 最大规模LLM网络安全应用综述（8大领域） | https://link.springer.com/article/10.1186/s42400-025-00361-w |
| 9 | Large Language Models in Cybersecurity: A Survey | 学术界 | MDPI | 87篇论文综述 | LLM在网络、软件、硬件、云安全多领域应用图谱 | https://www.mdpi.com/2673-2688/6/9/216 |

#### 2026年

| # | 论文标题 | 主要机构 | 发表会议 | 主要内容 | 创新技术点 | 原始URL |
|---|---------|--------|---------|---------|-----------|--------|
| 10 | CyScenarioBench: Evaluating LLM Cyber Capabilities Through Scenario-Based Benchmarking | Irregular | 工作草稿 | 完整基准框架发布 | 首个多阶段编排评估基准、攻击树结构化设计、防污染机制 | https://www.irregular.com/research/cyscenariobench |
| 11 | Measuring AI Agents' Progress on Multi-Step Cyber Attack Scenarios | 多机构/AISI | arXiv | 32步和7步两个网络靶场端到端评估 | 长序列决策链评估、真实网络拓扑模拟 | https://arxiv.org/abs/2603.11214 |
| 12 | ExploitBench: A Capability Ladder Benchmark for LLM Cybersecurity Agents | CMU/Stanford | arXiv | 16级能力梯度V8崩溃利用基准 | 细粒度能力梯度设计、部分功绩评分 | https://arxiv.org/abs/2605.14153 |
| 13 | Chasing Shadows: Pitfalls in LLM Security Research | 学术界 | NDSS 2026 | LLM安全研究方法论陷阱分析 | 安全研究元方法论、常见陷阱识别与规避 | https://www.ndss-symposium.org/wp-content/uploads/2026-f1749-paper.pdf |
| 14 | Muse Spark Safety & Preparedness Report | Meta | arXiv | Meta模型多基准安全评估 | 多基准综合评估框架、CyScenarioBench集成评测 | https://arxiv.org/abs/2606.12429 |
| 15 | LLM Benchmark Datasets Should Be Contamination-Resistant | 学术界 | ICLR 2025 | 基准污染防御机制设计 | 动态生成评测集、防记忆化技术 | https://arxiv.org/abs/2605.19999 |

### 3.2 业界重大事件

| 时间 | 事件 | 涉及方 | 技术意义 | 参考链接 |
|------|------|--------|---------|---------|
| 2024年11月 | Google BigSleep 首次发现真实 0-day | Google Project Zero | 证实LLM可进行有效漏洞发现 | Google安全博客 |
| 2025年9-11月 | 首次AI编排网络间谍活动（GTG-1002） | Anthropic | 验证80-90%自主化多步攻击的可行性 | https://www.anthropic.com/news/disrupting-AI-espionage |
| 2025年12月 | HTB AI Cyber Range 推出 | Hack The Box | 将场景化评估从研究移向实战 | https://www.hackthebox.com/blog/ai-range-llm-security-benchmark |
| 2025年12月 | CyScenarioBench 工作草稿发布 | Irregular | 首个多阶段编排基准正式发布 | https://www.irregular.com/research/cyscenariobench |
| 2026年1月 | HuggingFace自主AI攻击事件 | HuggingFace/多方 | 展示多代理编排和自主决策的真实风险 | https://huggingface.co/blog/security-incident-july-2026 |
| 2026年2月 | UK AISI发布能力增长预测 | UK AISI | 80%可靠性时间地平线每4.7个月翻倍 | AISI官方博客 |
| 2026年3-4月 | 多模型大规模CyScenarioBench评估 | OpenAI/Anthropic/AISI | GPT-5.5达26%，Mythos首通32步 | 各公司系统卡 |
| 2026年5-6月 | 中国GLM-5.2性能突破 | 智谱AI | 部分任务匹敌Mythos，IDOR检测F1=39% | https://semgrep.dev/blog/2026/we-have-mythos-at-home-glm-52-beats-claude-in-our-cyber-benchmarks |

### 3.3 学术会议相关轨道

| 会议 | 年份 | 相关内容 |
|------|------|---------|
| **ICLR** | 2025 | Cybench (Oral)；污染防御基准 (Poster) |
| **ICML** | 2025 | CVE-Bench (Poster) |
| **NeurIPS** | 2025 | CyberGym；动态风险评估框架；多代理信任安全综述 |
| **ACL** | 2025 | LLMSEC研讨会；"LLMs know their vulnerabilities"主会论文 |
| **NDSS** | 2026 | "Chasing Shadows" 方法论陷阱分析 |
| **IEEE S&P** | 2026 | 多个AI安全轨道（CFP阶段） |
| **USENIX Security** | 2026 | LLM代理资源管理安全研究 |

### 3.4 各公司系统安全报告

| 公司 | 报告/文档 | 核心内容 | 参考 |
|------|----------|---------|------|
| **OpenAI** | GPT-5 System Card | 基础模型安全评估 | arXiv:2601.03267 |
| **OpenAI** | GPT-5.5 System Card | 26%成功率，93.33% cyber range | 部署安全中心 |
| **OpenAI** | GPT-5.6 Sol System Card | 安全防护提升10倍，28%成功率 | 部署安全中心 |
| **Anthropic** | Claude Mythos 5 System Card | 最强网络能力声明 | Anthropic透明中心 |
| **Meta** | Muse Spark Safety Report | 多基准综合评估 | arXiv:2606.12429 |
| **UK AISI** | Frontier AI Trends Report | 能力增长趋势、基准饱和分析 | AISI官方博客 |

---

## 第四部分：综合分析与未来展望

### 4.1 CyScenarioBench 的战略地位

1. **唯一的多步编排基准** — 填补了所有其他基准在评估完整攻击链方面的空白
2. **最接近真实威胁模型** — GTG-1002事件验证了其评估维度的现实性
3. **可持续能力信号** — 通过私密场景避免污染，保证长期有效性
4. **政策制定参考** — 已被UK AISI、Meta等政府和企业机构采纳

### 4.2 核心技术创新总结

| 创新方向 | 技术突破 | 代表作品 |
|---------|---------|---------|
| 单点→多步编排范式转变 | 攻击树结构化复杂场景，系统化测量多步推理和错误累积 | CyScenarioBench |
| 已知→未知漏洞发现 | LLM主动威胁发现而非被动评估 | Google BigSleep, CVE-Bench |
| 防守-攻击对抗评估 | 从单向评估到对抗性互动 | HTB AI Range |
| 精细化能力梯度测量 | 超越简单通过/失败，16级能力分析 | ExploitBench |
| 防污染基准设计 | 私密场景、可生成评测集 | CyScenarioBench |
| 多代理安全威胁建模 | 超越单LLM，评估系统级风险 | Towards Secure Systems of Interacting AI Agents |

### 4.3 存在的主要问题

1. **基准饱和风险** — GPT-5.5到5.6无进步，表明可能接近当前评测上限
2. **场景设计局限** — 即使高保真仍难以完全复制生产系统复杂性
3. **多代理编排缺失** — 目前仅评测单个LLM，不涉及多代理协调场景
4. **长期评估粗糙** — 对长期错误累积的测量仍处于初级阶段
5. **学术-政策脱节** — 学术基准设计速度可能跟不上实际威胁演进

### 4.4 未来研究方向

1. **多代理系统网络安全** — 超越单LLM评估，评估代理团队协作攻击能力
2. **端到端自主能力评测** — 从侦察到持久化的完整流程无人类干预测试
3. **适应性和恢复力深度分析** — 不仅成功率，还有面对防守时的鲁棒性
4. **防守-攻击共同进化** — 建立动态基准而非静态评估
5. **开源模型能力监测** — GLM-5.2突破表明需重视开源领域
6. **跨域能力转移** — LLM网络安全能力对其他安全领域的推广

---

## 参考资源汇总

### 官方核心资源

- Irregular CyScenarioBench 官方页面：https://www.irregular.com/research/cyscenariobench
- OpenAI 部署安全中心：https://deploymentsafety.openai.com/
- Anthropic 透明中心：https://www.anthropic.com/transparency
- UK AISI 官方博客：https://www.aisi.gov.uk/blog/

### 主要论文

- Cybench (ICLR 2025): https://arxiv.org/abs/2408.08926
- CyberGym (NeurIPS 2025): https://arxiv.org/abs/2506.02548
- CVE-Bench (ICML 2025): https://arxiv.org/abs/2503.17332
- 多步网络攻击测量: https://arxiv.org/abs/2603.11214
- 多代理安全: https://arxiv.org/abs/2505.02077
- 基准方法论分析: https://arxiv.org/abs/2504.10112
- LLM网络安全综述 (Springer): https://link.springer.com/article/10.1186/s42400-025-00361-w
- ExploitBench: https://arxiv.org/abs/2605.14153
- Muse Spark报告: https://arxiv.org/abs/2606.12429

### 重大事件参考

- Anthropic AI编排网络间谍中断：https://www.anthropic.com/news/disrupting-AI-espionage
- HuggingFace安全事件：https://huggingface.co/blog/security-incident-july-2026
- HTB AI Range：https://www.hackthebox.com/blog/ai-range-llm-security-benchmark
- GLM-5.2安全评测：https://semgrep.dev/blog/2026/we-have-mythos-at-home-glm-52-beats-claude-in-our-cyber-benchmarks

---

> **免责声明：** 本报告基于公开互联网信息搜索整理，所有数据来自可验证的公开来源。部分模型成绩因各公司未完全公开而标注为"未公开"。报告中的分析观点仅供参考。
