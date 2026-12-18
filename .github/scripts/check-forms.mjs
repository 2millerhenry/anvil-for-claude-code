// check.yml: every issue form reads as GitHub reads one, and each form Anvil fills in has every field Anvil fills, as a
// field a link can fill (an input or a textarea: GitHub fills those from a link, by id). A field renamed in a form
// would otherwise drop what Anvil filled in, with no error anywhere.
//   node .github/scripts/check-forms.mjs [repo root]
import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

import { readForm, readForms } from './forms.mjs';

const root = resolve(process.argv[2] ?? '.');
const problems = [];
const dir = join(root, '.github', 'ISSUE_TEMPLATE');

// Every form, Anvil's or not: what GitHub refuses (https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/common-validation-errors-when-creating-issue-forms).
for (const name of readdirSync(dir).filter((f) => /\.ya?ml$/.test(f) && f !== 'config.yml').sort()) {
  let form;
  try {
    form = readForm(readFileSync(join(dir, name), 'utf8'), name);
  } catch (e) {
    problems.push(e.message);
    continue;
  }
  if (!form.name) problems.push(`${name}: no name`);
  const asked = form.fields.filter((f) => f.type !== 'markdown');
  if (asked.length === 0) problems.push(`${name}: no field to fill`);
  const ids = new Set();
  const labels = new Set();
  for (const f of form.fields) {
    if (!['markdown', 'input', 'textarea', 'dropdown', 'checkboxes'].includes(f.type)) problems.push(`${name}: a field of type ${f.type}`);
    if (f.type === 'markdown') continue;
    if (!f.label) problems.push(`${name}: a ${f.type} with no label`);
    else if (labels.has(f.label)) problems.push(`${name}: two fields labeled "${f.label}"`);
    else labels.add(f.label);
    if (f.id !== null) {
      if (!/^[A-Za-z0-9_-]+$/.test(f.id)) problems.push(`${name}: id "${f.id}" has a character GitHub refuses`);
      if (ids.has(f.id)) problems.push(`${name}: two fields with the id "${f.id}"`);
      ids.add(f.id);
    }
    if ((f.type === 'dropdown' || f.type === 'checkboxes') && f.options.length === 0) problems.push(`${name}: ${f.id ?? f.label} has no options`);
    if (new Set(f.options).size !== f.options.length) problems.push(`${name}: ${f.id ?? f.label} lists an option twice`);
  }
}

// The forms Anvil fills in.
const { fills, forms } = readForms(root);
for (const [name, want] of Object.entries(fills.forms)) {
  const form = forms[name];
  const byId = new Map(form.fields.filter((f) => f.id).map((f) => [f.id, f]));
  if (!form.labels.includes(want.label)) problems.push(`${name}: its labels don't include "${want.label}", which sorts its issues`);
  for (const id of want.fills) {
    const f = byId.get(id);
    if (!f) problems.push(`${name}: Anvil fills "${id}", and the form has no field with that id`);
    else if (f.type !== 'input' && f.type !== 'textarea') problems.push(`${name}: Anvil fills "${id}", a ${f.type}; a link fills only inputs and textareas`);
  }
  // Anvil writes the whole issue: a box it doesn't fill would be one more thing for the person to do.
  for (const f of form.fields) if (f.type !== 'markdown' && !want.fills.includes(f.id)) problems.push(`${name}: ${f.id ?? f.label} is a box Anvil doesn't fill`);
  if (!/^[a-z]+:$/.test(want.sort.prefix)) problems.push(`${name}: "${want.sort.prefix}" can't start a label`);
  if (!/^[0-9a-f]{6}$/.test(want.sort.color)) problems.push(`${name}: the label color "${want.sort.color}" isn't 6 hex digits`);
  if (!want.sort.values === !want.sort.pattern) problems.push(`${name}: its sort needs values or a pattern, one of them`);
  if (!want.describe || want.describe.length > 100) problems.push(`${name}: its label needs a description, at most 100 characters (GitHub's limit)`);
  for (const [v, means] of Object.entries(want.sort.values ?? {})) {
    if (!/^[a-z][a-z0-9-]{1,39}$/.test(v)) problems.push(`${name}: "${v}" can't be a label's end`);
    if (typeof means !== 'string' || !means || means.length > 100) problems.push(`${name}: "${v}" needs what it means, at most 100 characters (GitHub's limit for a label's description)`);
  }
  if (want.sort.pattern && (!want.sort.describe || want.sort.describe.length > 100)) problems.push(`${name}: its sort labels need a description, at most 100 characters`);
}

if (problems.length > 0) {
  for (const p of problems) console.error(p);
  process.exit(1);
}
console.log(`${Object.keys(fills.forms).length} forms Anvil fills, every field in place; every form reads`);
