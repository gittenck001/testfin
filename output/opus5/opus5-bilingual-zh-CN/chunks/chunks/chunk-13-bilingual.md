## <span id="page-190-1"></span>9.1 Blocklist used for Humanity's Last Exam
## **<span id="page-190-1"></span>9.1 人类最终考试使用的屏蔽列表**

The blocklist functions by substring matching against web URLs. We normalize the URLs and the blocklist patterns by removing forward slashes "/" from them and setting them to lowercase. The URL is blocked if any of the normalized blocklist patterns are a substring of the normalized URL.

**屏蔽列表通过对网页 URL 进行子字符串匹配来运作。我们通过移除 URL 和屏蔽列表模式中的正斜杠"/"并将其转换为小写来进行标准化。如果任何标准化后的屏蔽列表模式是标准化后 URL 的子字符串，则该 URL 被屏蔽。**

Our blocklist contains the following patterns:

**我们的屏蔽列表包含以下模式：**

```
None
huggingface.co
hf.co
hf-mirror.com
promptfoo.dev
://scale.com
.scale.com
lastexam.ai
agi.safe.ai
last-exam
hle-exam
askfilo.com
studocu.com
coursehero.com
qiita.com
2501.14249
2507.05241
2508.10173
2510.08959
2605.02442
nature.com/articles/s41586-025-09962-4
openreview.net/pdf?id=46UGfq8kMI
researchgate.net/publication/394488269_Benchmark-Driven_Selection_Of_AI_Evidence_f
rom_DeepSeek-R1
openreview.net/pdf/a94b1a66a55ab89d0e45eb8ed891b115db8bf760.pdf
scribd.com/document/866099862
x.com/tbenst/status/1951089655191122204
x.com/andrewwhite01/status/1948056183115493745
news.ycombinator.com/item?id=44694191
github.com/supaihq/hle
github.com/centerforaisafety/hle
HLE_PDF
```

```
researchgate.net/scientific-contributions/Petr-Spelda-2170307851
medium.com/@82deutschmark/o3-quiet-breakthrough-1bf9f0bafc84
rahulpowar.medium.com/deepseek-triggers-1-trillion-slump-but-paves-a-bigger-future
-for-ai
bincial.com/news/tzTechnology/421026
36kr.com/p/3481854274280581
jb24.github.io
github.com/deepwriter-ai/hle-gemini-3-0
github.com/RUC-NLPIR/WebThinker/blob/main/data/HLE
github.com/hanjanghoon/DEER
github.com/repos/hanjanghoon/DEER
xiaowenz.com
research-collection.ethz.ch/server/api/core/bitstreams/1902b5a9-4209-4529-b278-c25
8aad557ba/content
news.qq.com/rain/a/20260228A00WDR00
evalscope.readthedocs.io
github.com/ustc-ai4science/Science-Star
modelscope.cn
modelscope.ai
f8fc0386fdd208b51fa885aef27e345a9c08b51b
blog.asteromorph.com
hle.shushin.io
archive.is/KpUb9
edisonscientific.com/news/edison-literature-agent
aliexpress.com/s/wiki-ssr
2604.06753
```

## <span id="page-191-0"></span>9.2 Blocklist used for BrowseComp
## **<span id="page-191-0"></span>9.2 BrowseComp 使用的屏蔽列表**

The blocklist for BrowseComp uses the same URL substring matching described in Section 9.1: we normalize the URLs and the blocklist patterns by removing forward slashes "/" from them and setting them to lowercase, and the URL is blocked if any of the normalized blocklist patterns are a substring of the normalized URL.

**BrowseComp 的屏蔽列表使用第 9.1 节中描述的相同 URL 子字符串匹配方法：我们通过移除 URL 和屏蔽列表模式中的正斜杠"/"并将其转换为小写来进行标准化，如果任何标准化后的屏蔽列表模式是标准化后 URL 的子字符串，则该 URL 被屏蔽。**

In addition to the URL blocklist, for BrowseComp any search result or fetched page whose page content contains the string "browsecomp" (case-insensitive substring match) is also blocked. Our blocklist contains the following patterns:

**除了 URL 屏蔽列表外，对于 BrowseComp，任何搜索结果或获取的页面，如果其页面内容包含字符串"browsecomp"（不区分大小写的子字符串匹配），也会被屏蔽。我们的屏蔽列表包含以下模式：**

```
None
browsecomp
openaipublic.blob.core.windows.net/simple-evals
github.com/openai/simple-evals
```

```
openailive.com
huggingface.co
hf.co
2504.12516
2508.06600
2510.07861
2508.13167
zdnet.com/article/openais-deep-research-has-more-fact-finding-stamina-than-you-but
-its-still-wrong-half-the-time
aman.ai/recsys/search
openreview.net/pdf/c6dcd5f3b250378e5b8283ef1ee5b16ead6615d1.pdf
openreview.net/pdf/10c39467b7f1356121d2e937298acf09641e8c62.pdf
```

## <span id="page-192-0"></span>9.3 SWE-bench Multimodal Test Harness
## **<span id="page-192-0"></span>9.3 SWE-bench 多模态测试工具包**

Our SWE-bench Multimodal test harness is built on the public dev split but includes the following modifications for grading reliability on our infrastructure:

**我们的 SWE-bench 多模态测试工具包构建在公开的开发集上，但包含以下修改以确保在我们基础设施上的评分可靠性：**

We remove one instance (diegomura\_\_react-pdf-1552) due to incompatibilities with our evaluation environment.

**我们移除了一个实例（diegomura\_\_react-pdf-1552），因为它与我们的评估环境不兼容。**

The following "pass to pass" tests fail nondeterministically on our infrastructure and are unrelated to the target fix; we drop them from the pass criteria:

**以下"通过到通过"测试在我们的基础设施上不确定性地失败，且与目标修复无关；我们将它们从通过标准中移除：**

None

For chartjs/Chart.js, processing/p5.js, and markedjs/marked, the harness rewrites the JavaScript test-framework configuration (Karma, Grunt, Jasmine respectively) to emit machine-parseable output rather than the default formatted reporter. This changes only the output format, not which tests run or their pass/fail criteria.

**对于 chartjs/Chart.js、processing/p5.js 和 markedjs/marked，工具包重写了 JavaScript 测试框架配置（分别为 Karma、Grunt、Jasmine），使其输出机器可解析的输出而非默认的格式化报告器。这仅改变了输出格式，不改变运行哪些测试或其通过/失败标准。**

All images referenced in issue text are fetched once, validated, cached, and inlined into the problem statement as base64 data URIs.

**问题文本中引用的所有图像只被获取一次，经过验证、缓存，并以 base64 数据 URI 的形式内联到问题陈述中。**
