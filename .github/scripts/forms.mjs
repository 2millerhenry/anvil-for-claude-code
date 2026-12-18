// The issue forms as data: each field's type, id and label, and a dropdown's options. Only the shape these forms use
// (GitHub's form schema: https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-githubs-form-schema),
// read line by line, with no package to install. A line it doesn't understand is an error, never a guess.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const unquote = (v) => {
  const t = v.trim();
  if ((t.startsWith('"') && t.endsWith('"')) || (t.startsWith("'") && t.endsWith("'"))) return t.slice(1, -1).replace(/\\"/g, '"');
  return t;
};

/** A form's name, its labels, and its fields in order: { type, id, label, options }. */
export function readForm(text, file = 'form') {
  const form = { name: null, labels: [], fields: [] };
  let field = null;
  // The indent of the key that opened a block scalar (value: |) or an options list: deeper lines belong to it.
  let block = null;
  let options = null;
  for (const [i, raw] of text.split('\n').entries()) {
    const line = raw.replace(/\s+$/, '');
    if (line === '' || /^\s*#/.test(line)) continue;
    const indent = line.length - line.trimStart().length;
    const t = line.trim();
    const bad = () => new Error(`${file}:${i + 1}: can't read "${t}"`);
    if (block !== null && indent > block) continue;
    block = null;
    if (options !== null && indent > options) {
      // An option ("- Blocked it", or a checkbox's "- label: …"), or a checkbox option's own key ("required: true").
      if (t.startsWith('- ')) {
        const label = /^label:\s*(.*)$/.exec(t.slice(2));
        field.options.push(unquote(label ? label[1] : t.slice(2)));
      } else if (!/^required:\s*(?:true|false)$/.test(t)) throw bad();
      continue;
    }
    options = null;
    if (indent === 0) {
      const m = /^([a-z_]+):\s*(.*)$/.exec(t);
      if (!m) throw bad();
      if (m[1] === 'name') form.name = unquote(m[2]);
      else if (m[1] === 'labels') form.labels = m[2].replace(/^\[|\]$/g, '').split(',').map(unquote).filter(Boolean);
      continue;
    }
    const item = /^- type:\s*(\S+)$/.exec(t);
    if (item && indent === 2) {
      field = { type: item[1], id: null, label: null, options: [] };
      form.fields.push(field);
      continue;
    }
    const kv = /^([a-z_]+):\s*(.*)$/.exec(t);
    if (!field || !kv) throw bad();
    const [, key, value] = kv;
    if (key === 'id') field.id = unquote(value);
    else if (key === 'label' && field.label === null) field.label = unquote(value);
    else if (key === 'options') options = indent;
    if (/^[|>][+-]?$/.test(value)) block = indent;
  }
  return form;
}

/** The fill contract (.github/anvil-fills.json) and each form it names, by file name. */
export function readForms(root) {
  const fills = JSON.parse(readFileSync(join(root, '.github', 'anvil-fills.json'), 'utf8'));
  const forms = {};
  for (const name of Object.keys(fills.forms)) forms[name] = readForm(readFileSync(join(root, '.github', 'ISSUE_TEMPLATE', name), 'utf8'), name);
  return { fills, forms };
}

/** What an issue Anvil wrote asks to be sorted by: its last line, "Anvil 0.14.0 · Claude Code 2.1.346 · macOS ·
 *  reason:narrower" ({ prefix: 'reason:', value: 'narrower' }). Only a line of that shape, alone on its line, counts, and
 *  the last one: words quoted above it are never it. Null: none. */
export function sortIn(body) {
  let found = null;
  for (const line of String(body ?? '').replace(/\r\n?/g, '\n').split('\n')) {
    const m = /^Anvil(?: \d[\w.-]*)?(?: · [^·]+)* · ([a-z]+:)(\S+)$/.exec(line.trimEnd());
    if (m) found = { prefix: m[1], value: m[2] };
  }
  return found;
}
