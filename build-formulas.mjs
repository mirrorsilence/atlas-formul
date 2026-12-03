import { readFile, writeFile } from 'node:fs/promises';
import vm from 'node:vm';
import katex from 'katex';
import { formulas, examples } from './formulas-source.mjs';

const topicsSource = await readFile(new URL('./topics.js', import.meta.url), 'utf8');
const regions = vm.runInNewContext(topicsSource + '\nregions;');
const topics = regions.flatMap(region => region.topics);
const ids = topics.map(([id]) => id);
if (new Set(ids).size !== ids.length) throw new Error('Duplicate topic IDs');
const result = {};
const renderedExamples = {};
const renderedTheory = {};
const render = code => katex.renderToString(code, { output: 'mathml', displayMode: true, throwOnError: true });
function renderProse(text) {
  return text.split('\n\n').map(paragraph => {
    const pieces = paragraph.split('$');
    if (pieces.length % 2 !== 1) throw new Error('Unclosed inline formula');
    return pieces.map((piece,index) => index % 2
      ? katex.renderToString(piece, { output: 'mathml', throwOnError: true })
      : piece.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
    ).join('');
  });
}
for (const [id,,,,theory,notation] of topics) {
  if (!formulas[id]) throw new Error('Missing formula source for ' + id);
  if (!examples[id]) throw new Error('Missing example for ' + id);
  try {
    result[id] = formulas[id].trim().split('\n').map(render);
    const [text, math] = examples[id];
    renderedTheory[id] = [renderProse(theory), renderProse(notation)];
    renderedExamples[id] = [renderProse(text), render(math)];
  } catch (error) {
    throw new Error('Invalid LaTeX for ' + id, { cause: error });
  }
}
if (Object.keys(formulas).some(id => !ids.includes(id))) throw new Error('Unused formula source');
await writeFile(new URL('./math.js', import.meta.url),
  '// Generated from topics.js and formulas-source.mjs. Run npm run build:formulas after editing.\n'
  + 'const topicMath = ' + JSON.stringify(result, null, 2) + ';\n'
  + 'const topicTheory = ' + JSON.stringify(renderedTheory, null, 2) + ';\n'
  + 'const topicExamples = ' + JSON.stringify(renderedExamples, null, 2) + ';\n');
console.log('Rendered ' + Object.values(result).flat().length + ' formulas for ' + ids.length + ' topics.');
