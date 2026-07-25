export const meta = {
  name: 'bilingual-md-translate',
  description: 'Translate markdown files under output/ into English+Chinese bilingual versions, verify completeness, and polish formatting',
  phases: [
    { title: 'Discover', detail: 'find md files and compute paragraph-safe chunk boundaries' },
    { title: 'Translate', detail: 'parallel chunk translation into bilingual format' },
    { title: 'Merge', detail: 'merge chunk parts into final bilingual file' },
    { title: 'Verify', detail: 'completeness check against original' },
    { title: 'Polish', detail: 'beautify formatting and clean up' },
  ],
}

const FORMAT_RULES = `
双语对照格式规则（必须严格遵守）：
1. 英文段落原样保留，一个段落内部绝不折行、绝不拆分、绝不改动任何字符。
2. 每个英文段落之后，空一行，然后写中文翻译，中文整段用 **加粗** 包裹（即以 ** 开头、以 ** 结尾的一整段）。
3. 标题：保留英文标题行（含 # 前缀），紧接下一行（中间不空行）写 > **中文标题译文**（引用块加粗），标题的中文不重复 # 号。
4. 列表项：每个英文列表项行保持原样，在其正下方新增一行，使用相同缩进，内容为 **中文译文**（作为该项的续行，前面不加列表符号，缩进对齐到列表项文字起始位置）。
5. 代码块（\`\`\` 包裹）、URL、行内代码、图片链接：原样保留，不翻译，不在代码块内部插入任何内容。代码块前如有说明段落照常翻译。
6. 表格：保留英文表格，在表格后空一行，给出中文版表格（结构相同、单元格翻译成中文）。
7. 空行纪律（最重要）：任意两个块之间恰好一个空行；绝不允许连续两个及以上空行；绝不允许把一句话断成多行；不要在文件开头或结尾添加多余空行；每个部分文件以恰好一个换行符结尾。
8. 不添加任何额外的页眉、页脚、分隔线、说明文字或"翻译由XX完成"之类的内容。
9. 中文翻译要准确、流畅、符合技术文档表达习惯，专有名词（产品名、API名、代码标识符）保留英文。`

phase('Discover')
log('扫描 output 目录下的 markdown 文件并计算分块边界')
const discovery = await agent(
  `你是研究型agent，只做只读操作和结构化输出。任务：
1. 用 find 找到 output 目录（含所有子目录）下的所有 .md 文件，排除文件名包含 "bilingual" 的文件。
2. 对每个文件用 wc -l 获取总行数。
3. 对每个文件计算分块边界：目标每块约 220 行，但边界必须落在空行上（段落间隔），绝不能把一个段落、列表块、代码块或表格从中间切开。用 grep -n '^$' <file> 找空行位置，同时用 grep -n '^\\\`\\\`\\\`' 找代码围栏行号以确保边界不落在代码块内部（围栏成对出现，边界行号必须位于偶数个围栏之外）。
4. 输出每个文件的 path（相对路径）、totalLines、chunks 数组（每个 chunk 为 {start, end}，1-based 行号，连续覆盖 1 到 totalLines，无缝隙无重叠）。
工作目录: /Users/peter/llms/test-pdf-md57`,
  {
    label: 'discover-files',
    schema: {
      type: 'object',
      properties: {
        files: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              path: { type: 'string' },
              totalLines: { type: 'number' },
              chunks: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: { start: { type: 'number' }, end: { type: 'number' } },
                  required: ['start', 'end'],
                },
              },
            },
            required: ['path', 'totalLines', 'chunks'],
          },
        },
      },
      required: ['files'],
    },
  }
)

if (!discovery || !discovery.files || discovery.files.length === 0) {
  log('未发现任何待翻译的 md 文件，结束。')
} else {
  log(`发现 ${discovery.files.length} 个文件: ${discovery.files.map((f) => `${f.path}(${f.totalLines}行,${f.chunks.length}块)`).join(', ')}`)

  const results = []
  for (const file of discovery.files) {
    const dir = file.path.substring(0, file.path.lastIndexOf('/'))
    const base = file.path.substring(file.path.lastIndexOf('/') + 1).replace(/\.md$/, '')
    const partsDir = `${dir}/.bilingual_parts_${base}`
    const finalPath = `${dir}/${base}.bilingual.md`

    phase('Translate')
    log(`翻译 ${file.path}：${file.chunks.length} 个分块并行处理`)
    const partResults = await parallel(
      file.chunks.map((chunk, i) => () =>
        agent(
          `你的任务是把一个 markdown 文件的指定行范围翻译成中英对照格式，并写出一个部分文件。
源文件: ${file.path}（工作目录 /Users/peter/llms/test-pdf-md57）
行范围: 第 ${chunk.start} 行到第 ${chunk.end} 行（用 sed -n '${chunk.start},${chunk.end}p' ${file.path} 读取，或用 Read 工具带 offset/limit 读取）。
输出文件: ${partsDir}/part_${String(i).padStart(3, '0')}.md（先 mkdir -p ${partsDir}）。
${FORMAT_RULES}
额外要求：
- 该行范围内的每一个英文段落/标题/列表项/表格都必须有对应中文，不得遗漏任何内容。
- 如果范围开头或结尾是空行，忽略多余空行即可，输出文件内部依然遵守"块间恰好一个空行"。
- 写完后重新读取自己的输出文件做一次自检：确认没有连续空行（grep -c 检查），确认英文原文行未被改动。有问题就修正。
完成后回复 "DONE part_${String(i).padStart(3, '0')}，共翻译 N 个块级元素"。`,
          { label: `${base}-chunk-${i}`, phase: 'Translate' }
        )
      )
    )
    const okParts = partResults.filter(Boolean).length
    log(`${file.path}: ${okParts}/${file.chunks.length} 个分块完成`)

    phase('Merge')
    const mergeResult = await agent(
      `任务：合并翻译分块文件。工作目录 /Users/peter/llms/test-pdf-md57。
1. 按文件名顺序（part_000.md, part_001.md, ...）将 ${partsDir}/ 下共 ${file.chunks.length} 个部分文件合并为 ${finalPath}。
2. 合并方法：确保相邻两个部分文件的接缝处恰好一个空行（不能是0个，也不能是2个以上）。可以用脚本：对每个部分文件去掉首尾多余空行，然后用单个空行连接。
3. 合并后检查：文件中不得存在连续两个及以上空行（用 awk 或 grep -Pzo 检查并修复）；文件以单个换行符结尾。
4. 如果发现某个 part 文件缺失，明确报告缺失的编号，不要跳过。
完成后报告最终文件行数和是否有缺失分块。`,
      { label: `${base}-merge`, phase: 'Merge' }
    )
    log(`合并完成: ${finalPath}`)

    phase('Verify')
    const verify = await agent(
      `任务：校验双语翻译文件的完整性。工作目录 /Users/peter/llms/test-pdf-md57。
原文: ${file.path}（共 ${file.totalLines} 行）
译文: ${finalPath}
校验步骤：
1. 结构对照：提取原文的所有标题行（grep -n '^#' ）与译文中的英文标题行对照，必须一一对应且顺序一致。
2. 内容抽查 + 全面扫描：确认原文的每一个英文段落都出现在译文中且其后跟有加粗中文翻译。可以用脚本抽取原文所有非空且非代码块的首行文字，在译文中逐一 grep 验证存在性，列出所有缺失项。
3. 代码块数量对照：原文与译文的 \\\`\\\`\\\` 围栏数量应一致。
4. 发现任何遗漏或错误，直接编辑 ${finalPath} 补上缺失的英文原文段落及其中文翻译（遵守以下格式规则）。
${FORMAT_RULES}
完成后报告：检查了多少个块级元素、发现并修复了多少处遗漏。`,
      { label: `${base}-verify`, phase: 'Verify' }
    )

    phase('Polish')
    const polish = await agent(
      `任务：对双语 markdown 文件做最终排版美化。工作目录 /Users/peter/llms/test-pdf-md57。
文件: ${finalPath}
美化要求：
1. 空行修复（最高优先级）：全文不得有连续两个及以上空行；不得有段落内部被错误折行/断行的情况（一个英文段落应该是一个逻辑行或原文的自然换行，中文翻译整段一行）；块与块之间恰好一个空行。用脚本先全局压缩连续空行（如 awk 'BEGIN{b=0} /^$/{b++; if(b<2) print; next} {b=0; print}'），再人工抽查。
2. 格式统一：所有中文段落翻译使用 **加粗** 包裹；标题的中文使用 > **加粗引用** 格式紧跟英文标题；检查是否有遗漏加粗或格式不一致的地方并统一。
3. 检查加粗语法正确性：** 必须成对闭合，不能出现 ****、** ** 或未闭合的情况（grep 检查）。
4. 在文件最顶部加一行主标题说明（如果原文有主标题则不用加），保持简洁。
5. 确认代码块、表格、链接渲染正常（围栏成对、表格分隔行完整）。
6. 完成后删除临时目录 ${partsDir}。
完成后报告修复了哪些排版问题、最终文件行数。`,
      { label: `${base}-polish`, phase: 'Polish' }
    )

    results.push({ file: file.path, output: finalPath, verify, polish })
  }

  log(`全部完成。生成文件: ${results.map((r) => r.output).join(', ')}`)
}
