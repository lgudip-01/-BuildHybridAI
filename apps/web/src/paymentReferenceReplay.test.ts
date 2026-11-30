import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { validateExplanationGrounding } from '@clause-guard/core/analysis';
import type { Analysis, CleanText } from '@clause-guard/core/types';

const captures = JSON.parse(readFileSync(new URL('../../../reports/desktop-cloud-20261129.json', import.meta.url), 'utf8')) as {
  sample: string; preview: { clauses: { id: string; text: string }[] };
  result: { restored: Analysis[] };
}[];

it.each([
  { sample:'freelance', values:[['004417829316','[ACCOUNT_1]'],['111000614','[ACCOUNT_2]'],['DE89 3704 0044 0532 0130 00','[ACCOUNT_3]']] },
  { sample:'promissory-note', values:[['3301 8842 0067','[ACCOUNT_1]'],['322271627','[ACCOUNT_2]']] },
])('retains the captured correct financial-role response: $sample', ({ sample, values }) => {
  const record = captures.find(row => row.sample === sample)!;
  const source = record.preview.clauses.find(clause => clause.id === 'c5')!.text as CleanText;
  const captured = record.result.restored.find(row => row.clauseId === 'c5')!;
  // Replay only the financial-role check: restore the original account tokens
  // in actual public-fixture prose, not a full privacy/schema/provider replay.
  const references = (text: string) => values.reduce((value, [raw, token]) => value.split(raw!).join(token!), text);
  expect(captured.explanation).toContain(values[0]![0]);
  expect(() => validateExplanationGrounding({ ...captured,
    explanation:references(captured.explanation), redline:references(captured.redline),
    questions:captured.questions.map(references),
  }, source)).not.toThrow();
});
