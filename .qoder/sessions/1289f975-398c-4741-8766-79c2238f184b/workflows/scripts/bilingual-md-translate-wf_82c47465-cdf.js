export const meta = {
  name: 'bilingual-md-translate',
  description: 'Translate output/ md files into English+Chinese bilingual format with verification and polish',
  phases: [
    { title: 'Translate', detail: 'one agent per chunk, English paragraph + bold Chinese' },
    { title: 'Verify', detail: 'per-chunk completeness check and fix' },
    { title: 'Merge', detail: 'concatenate chunks into final file' },
    { title: 'Polish', detail: 'formatting cleanup and final completeness check' },
  ],
}

const { file, outFile, chunkDir, chunks } = args

const styleSpec = `
BILINGUAL FORMAT SPEC (follow EXACTLY, consistency across the whole document is critical):
1. Headings: keep the English heading and append the Chinese translation on the SAME line, e.g.
   "## **Executive Summary**（摘要）". Preserve any <span id=...></span> anchors exactly as-is.
2. Normal paragraphs: keep the full English paragraph UNCHANGED as one block. Then ONE blank line, then the Chinese translation as a blockquote in bold:
   > **中文翻译内容……**
   The Chinese translation must be a single blockquote block (if long, continue with "> **……**" style lines is NOT allowed — keep it one continuous "> **...**" line/paragraph; do not hard-wrap).
3. List items: keep the English item, and append the Chinese inline after an em dash, bolded:
   "- English item text — **中文翻译**". Same for numbered lists. Do NOT create separate Chinese list copies.
4. Tables: keep table structure intact and valid. For cells containing sentences/phrases, append "<br>**中文**" inside the same cell. Pure numbers, model names, benchmark names stay as-is. The table of contents table (if present): append Chinese after each entry inside the cell. NEVER break table rows across lines — each row must stay on ONE line.
5. Links/images/footnotes/anchors: preserve URLs and markdown syntax exactly. Translate link text as "English text（中文）" when it is a sentence.
6. Blank lines: EXACTLY ONE blank line between blocks. NEVER emit two or more consecutive blank lines. NEVER add trailing spaces. NEVER break a paragraph into multiple lines that were one line in the source.
7. Do not add any commentary, preamble, or "translated by" notes. Do not wrap output in code fences.
8. Translation quality: accurate, natural technical Chinese; keep terms like RSP, ASL-3, benchmark names, model names in English within the Chinese text.`

phase('Translate')
log(`Translating ${chunks.length} chunks of ${file}`)

const results = await pipeline(
  chunks,
  async (_, c, i) => {
    const n = String(i + 1).padStart(2, '0')
    const chunkFile = `${chunkDir}/chunk-${n}.md`
    await agent(
      `You are a professional EN->ZH technical translator. Task: produce a bilingual (English + Chinese) version of a slice of a markdown file.

Source file: ${file}
Your slice: lines ${c.start} to ${c.end} (inclusive).

Steps:
1. Extract your slice: run Bash: sed -n '${c.start},${c.end}p' ${file} > ${chunkDir}/src-${n}.md
2. Read ${chunkDir}/src-${n}.md fully.
3. Write the bilingual version to ${chunkFile} using the Write tool. Every English heading, paragraph, list item, and table in the slice MUST appear with its Chinese translation per the spec below. Nothing may be dropped or reordered.
4. The output file must start and end cleanly: no leading blank lines, exactly one trailing newline.
${styleSpec}

When done, reply with just: DONE lines=<number of lines in ${chunkFile}>`,
      { label: `translate chunk ${n} (L${c.start}-${c.end})`, phase: 'Translate' }
    )
    return { n, chunkFile, src: `${chunkDir}/src-${n}.md`, start: c.start, end: c.end }
  },
  async (t, c, i) => {
    if (!t) return null
    await agent(
      `You are a bilingual translation completeness reviewer.

Source (English original): ${t.src}
Bilingual translation: ${t.chunkFile}

Check and FIX in place (edit ${t.chunkFile} directly):
1. COMPLETENESS: every heading, paragraph, list item and table row of the source must be present in the translation, in the same order, each with a Chinese translation. Compare heading lines: grep -c '^#' on both files must match. If anything is missing or untranslated, add it.
2. FORMAT: verify the spec below is followed. Fix violations: no consecutive blank lines (run: perl -i -0pe 's/\\n{3,}/\\n\\n/g' ${t.chunkFile}), Chinese paragraph translations must be "> **...**" blockquotes, list items use "— **中文**" inline style, table rows are single lines and column counts are consistent, no stray code fences or translator notes.
3. Do NOT re-translate correct content; only fix problems.
${styleSpec}

Reply with just: OK or FIXED <short summary>`,
      { label: `verify chunk ${t.n}`, phase: 'Verify' }
    )
    return t
  }
)

const done = results.filter(Boolean)
log(`Translated and verified ${done.length}/${chunks.length} chunks`)

phase('Merge')
await agent(
  `Merge bilingual markdown chunks into one file.

Chunk files, in strict order: ${done.map(t => t.chunkFile).join(', ')}

Steps:
1. Concatenate them into ${outFile} ensuring EXACTLY ONE blank line between chunks and no consecutive blank lines anywhere. Use a robust approach, e.g.:
   Bash: for f in ${chunkDir}/chunk-*.md; do cat "$f"; printf '\\n'; done > ${outFile}
   then: perl -i -0pe 's/\\n{3,}/\\n\\n/g; s/\\n+\\z/\\n/' ${outFile}
2. Sanity check: heading count of ${outFile} (grep -c '^#') must equal heading count of ${file}. Report both numbers.

Reply with: MERGED headings_src=<n> headings_out=<n> lines=<n>`,
  { label: 'merge chunks', phase: 'Merge' }
)

phase('Polish')
await agent(
  `Final polish + integrity pass on the bilingual markdown file ${outFile} (source original: ${file}).

Do the following, editing ${outFile} in place:
1. Integrity: compare structure with source — grep -c '^#', table row counts (grep -c '^|'). Every source heading must exist in the output with a Chinese translation appended. If any section is missing its Chinese translation, translate and insert it.
2. Formatting cleanup (the user explicitly demands NO stray/extra line-break problems):
   - Collapse any 2+ consecutive blank lines to one: perl -i -0pe 's/\\n{3,}/\\n\\n/g' ${outFile}
   - Remove trailing whitespace: perl -i -pe 's/[ \\t]+$//' ${outFile}
   - Ensure blockquote Chinese translations are single continuous "> **...**" blocks, not broken across bare lines.
   - Ensure every table row is one single line and tables render (consistent pipe counts per table).
   - Check chunk seams: read ~10 lines around each seam to confirm no duplicated or missing content and consistent style.
3. Beautify for readability:
   - Add a top title block: after the main H1, add a horizontal rule "---" and a short bilingual note line: "*English-Chinese bilingual edition · 中英对照版*".
   - Ensure a "---" separator line before each "## " level-2 heading (but never create double separators or extra blank lines).
4. Verify the final file renders as valid markdown: spot-check 3 random sections with Read.
${styleSpec}

Reply with: POLISHED headings=<n> lines=<n> issues_fixed=<short list>`,
  { label: 'polish + final check', phase: 'Polish' }
)

log(`Done. Final file: ${outFile}`)
return { outFile, chunks: done.length }