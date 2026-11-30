import 'fake-indexeddb/auto';
import { openDB } from 'idb';
import { describe, expect, it } from 'vitest';
import type { AiBridge, Analysis, Clause, OnDeviceStatus } from '@clause-guard/core/types';
import { leakCheck } from './leakCheck';
import { mask } from './mask';
import { classify, readClause } from './onDevice';
import { unmask } from './unmask';

type ModelEntity = { text: string; kind: string; party: boolean };

// Stands in for the on-device model: reports each known entity that appears in the prompt, and the clause type.
function fakeBridge(
  known: ModelEntity[],
  options: { status?: OnDeviceStatus; answer?: string; type?: string } = {},
): AiBridge {
  return {
    onDeviceStatus: async () => options.status ?? 'available',
    onDevice: async (prompt) => {
      if (options.answer !== undefined) return options.answer;
      if (prompt.startsWith('Classify')) return '{"type": "payment"}';
      return JSON.stringify({ type: options.type ?? 'payment', entities: known.filter((e) => prompt.includes(e.text)) });
    },
    analyze: async () => {
      throw new Error('not used');
    },
  };
}

const clauses: Clause[] = [
  {
    id: 'c1',
    index: 0,
    text: 'This Agreement is made on January 1, 2026 between Acme Corp ("the Company") and Dana Reyes ("Contractor").',
  },
  {
    id: 'c2',
    index: 1,
    text: "Acme's payment of $12,500 is due to Reyes at dana@reyes.dev within 30 days. Acme pays all fees.",
  },
];

const model: ModelEntity[] = [
  { text: 'Acme Corp', kind: 'organization', party: true },
  { text: 'Dana Reyes', kind: 'person', party: true },
  { text: 'the Company', kind: 'organization', party: false },
  { text: 'Globex Industries', kind: 'organization', party: false }, // not in the text
];

const SENSITIVE = ['Acme', 'Dana', 'Reyes', 'January 1, 2026', '$12,500', 'dana@reyes.dev'];

describe('mask', () => {
  for (const available of [true, false]) {
    it.each([
      "You must sign\nthe Company's standard Proprietary Information and Inventions Agreement before your first day.",
      "You must sign the Company's standard\nProprietary Information and Inventions Agreement before your first day.",
      "You must sign the Company's standard Proprietary Information\r\nand Inventions Agreement before your first day.",
      "🧾 Keep this opening.\r\n\r\nYou must sign\r\nthe Company's standard Proprietary Information\r\nand Inventions Agreement before your first day.",
    ])(`preserves wrapped generic document references (model available: ${available}): %s`, async text => {
      const result = await mask(crypto.randomUUID(), [{ id: 'c1', index: 0, text }], fakeBridge([], {
        status: available ? 'available' : 'unavailable',
        answer: JSON.stringify({ type: 'other', entities: [
          { text: 'Proprietary Information and Inventions Agreement', kind: 'organization', party: false },
        ] }),
      }));
      expect(result.ok).toBe(true);
      if (!result.ok) throw new Error('Expected reviewable preview');
      expect(result.clauses[0]!.text).toBe(text);
      expect(result.ledger).toEqual([]);
    });

    it.each([
      'Sign the standard Northwind Inventions\nAgreement before your first day.',
      'Sign the standard Proprietary Information\nand Inventions Agreement LLC ("PIIA"). PIIA signs.',
      'Sign the standard Proprietary Information\nand Inventions Agreement ("PIIA"). PIIA signs.',
    ])(`keeps wrapped private document/company names masked (model available: ${available}): %s`, async text => {
      const result = await mask(crypto.randomUUID(), [{ id: 'c1', index: 0, text }], fakeBridge([], {
        status: available ? 'available' : 'unavailable',
        answer: JSON.stringify({ type: 'other', entities: [
          { text: 'Northwind Inventions Agreement', kind: 'organization', party: false },
          { text: 'Proprietary Information and Inventions Agreement LLC', kind: 'organization', party: true },
        ] }),
      }));
      expect(result.ok).toBe(true);
      if (!result.ok) throw new Error('Expected private masking');
      expect(result.clauses[0]!.text).not.toMatch(/Northwind|Proprietary|PIIA/);
      expect(result.ledger.length).toBeGreaterThan(0);
    });
  }

  it.each([true, false])('keeps descriptive document references in the real preview (model available: %s)', async available => {
    const text = 'The parties evaluate a joint venture (the "Purpose"). Use information for the Purpose only. ' +
      'You must sign the Company\'s standard Proprietary Information and Inventions Agreement before your first day.';
    const bridge = fakeBridge([
      { text: 'the Purpose', kind: 'organization', party: false },
      { text: 'Purpose', kind: 'person', party: false },
      { text: 'Proprietary Information and Inventions Agreement', kind: 'organization', party: false },
    ], { status: available ? 'available' : 'unavailable' });
    const result = await mask(`generic-references-${available}`, [{ id: 'c1', index: 0, text }], bridge);
    expect(result.ok).toBe(true);
    if (!result.ok) throw new Error('Expected reviewable preview');
    expect(result.clauses[0]!.text).toBe(text);
    expect(result.ledger).toEqual([]);
  });

  it.each([true, false])('preserves masking of private names beside generic references (model available: %s)', async available => {
    const text = 'Purpose Labs LLC ("Purpose Labs") and Dana Reyes agree to evaluate a project (the "Purpose"). ' +
      'Use data for the Purpose only. Sign the standard Northwind Inventions Agreement. ' +
      'Purpose Labs LLC signs the standard Proprietary Information and Inventions Agreement.';
    const result = await mask(`private-names-${available}`, [{ id: 'c1', index: 0, text }], fakeBridge([
      { text: 'Purpose Labs LLC', kind: 'organization', party: true },
      { text: 'Dana Reyes', kind: 'person', party: true },
      { text: 'Northwind Inventions Agreement', kind: 'organization', party: false },
      { text: 'Purpose', kind: 'organization', party: false },
    ], { status: available ? 'available' : 'unavailable' }));
    expect(result.ok).toBe(true);
    if (!result.ok) throw new Error('Expected masked preview');
    const preview = result.clauses[0]!.text;
    expect(preview).not.toMatch(/Purpose Labs|Dana|Reyes|Northwind/i);
    // Purpose also starts a real company name here. Keep conservative alias
    // masking in that collision; no generic-term exemption may reveal it.
    // Agreement is also an alias of the privately named document in this
    // synthetic collision. Its generic use may stay masked for privacy.
    expect(preview).toContain('standard Proprietary Information and Inventions ');
  });

  it.each([
    'Purpose Inc. ("Purpose") evaluates a project (the "Purpose"). Purpose Inc. signs.',
    'The standard Proprietary Information and Inventions Agreement LLC ("PIIA") signs. PIIA agrees.',
    'The standard Proprietary Information and Inventions Agreement ("PIIA") signs. PIIA agrees.',
  ])('does not exempt a company whose name resembles descriptive vocabulary: %s', async text => {
    const result = await mask(crypto.randomUUID(), [{ id: 'c1', index: 0, text }], fakeBridge([], { status: 'unavailable' }));
    expect(result.ok).toBe(true);
    if (!result.ok) throw new Error('Expected private company masking');
    expect(result.clauses[0]!.text).not.toMatch(/Purpose|Proprietary|PIIA/);
    expect(result.ledger.length).toBeGreaterThan(0);
  });

  it.each([true, false])('binds explicit non-prefix aliases only to adjacent names (model available: %s)', async available => {
    const text = 'Northwind Analytics Inc. ("NWA") hires Bellhaven Robotics LLC ("BHR"). ' +
      'NWA pays BHR. The project ("Launch") starts tomorrow.';
    const result = await mask(crypto.randomUUID(), [{ id: 'c1', index: 0, text }], fakeBridge([
      { text: 'Northwind Analytics Inc.', kind: 'organization', party: true },
      { text: 'Bellhaven Robotics LLC', kind: 'organization', party: true },
    ], { status: available ? 'available' : 'unavailable' }));
    expect(result.ok).toBe(true);
    if (!result.ok) throw new Error('Expected masked explicit aliases');
    expect(result.clauses[0]!.text).not.toMatch(/Northwind|Bellhaven|NWA|BHR/);
    expect(result.clauses[0]!.text).toContain('("Launch")');
    const [restored] = await unmask(result.docId, [{ clauseId: 'c1', risk: 'low',
      explanation: result.clauses[0]!.text, redline: '', questions: [] }]);
    expect(restored!.explanation).toContain('Northwind Analytics Inc. pays Bellhaven Robotics LLC.');
  });

  it('does not assign an explicit group alias to either separately named person', async () => {
    const text = 'Jane Smith and Sam Ortega ("TeamJ") sign. Jane Smith works. Sam Ortega works.';
    const result = await mask(crypto.randomUUID(), [{ id: 'c1', index: 0, text }], fakeBridge([
      { text: 'Jane Smith and Sam Ortega', kind: 'person', party: true },
      { text: 'Jane Smith', kind: 'person', party: true },
      { text: 'Sam Ortega', kind: 'person', party: true },
    ]));
    expect(result).toMatchObject({ ok: false, leaks: [{ reason: expect.stringContaining('ambiguous group') }] });
  });

  it('retains an explicit uppercase non-identifying role', async () => {
    const result = await mask(crypto.randomUUID(), [{ id: 'c1', index: 0,
      text: 'Acme Corp ("CLIENT") pays the Contractor.' }], fakeBridge([], { status: 'unavailable' }));
    expect(result.ok).toBe(true);
    if (!result.ok) throw new Error('Expected private name and readable role');
    expect(result.clauses[0]!.text).not.toContain('Acme');
    expect(result.clauses[0]!.text).toContain('"CLIENT"');
  });

  it('preserves the full pronoun set from merged PR #26 without excluding compound organization names', async () => {
    const pronouns = ['I', 'Me', 'My', 'Mine', 'We', 'Us', 'Our', 'Ours', 'You', 'Your', 'Yours',
      'He', 'Him', 'His', 'She', 'Her', 'Hers', 'They', 'Them', 'Their', 'Theirs', 'It', 'Its', 'Yourself', 'Yourselves'];
    const texts = pronouns.map(word => `${word} may review this agreement.`);
    texts.push('Us Foods LLC pays Dr. Anika Bose.');
    const result = await mask('merged-pronouns', texts.map((text, index) => ({id:`c${index + 1}`, index, text})),
      fakeBridge([...pronouns.map(text => ({text, kind:'person', party:true})),
        {text:'Us Foods LLC', kind:'organization', party:true}, {text:'Dr. Anika Bose', kind:'person', party:true}]));
    if (!result.ok) throw new Error(JSON.stringify(result.leaks));
    expect(result.clauses.slice(0, pronouns.length).map(c => c.text)).toEqual(texts.slice(0, pronouns.length));
    expect(result.clauses.at(-1)!.text).not.toMatch(/Foods|Anika|Bose/);
  });

  describe('coordinated tenants (#22)', () => {
    // Same fixture/acceptance as Likhil's merged PR #27; retain our additional
    // explicit-organization and ambiguous-collision checks below.
    it.each(['patterns', 'model'] as const)('matches merged #27 preamble, alias and signature behavior with %s', async source => {
      const texts = [
        'This Lease is made on January 15, 2026 between Margaret O\'Connell ("Landlord") and Wei Zhang and Lucia Fernandez ("Tenants").',
        "5. Maintenance. Tenants must report needed repairs promptly. Ms. O'Connell can be reached at (503) 555-0187.",
        "Landlord: Margaret O'Connell\nTenant: Wei Zhang\nTenant: Lucia Fernandez",
      ];
      const docId = `merged-coordinated-${source}`;
      const result = await mask(docId, texts.map((text, index) => ({id:`c${index + 1}`, index, text})), fakeBridge([
        {text:"Margaret O'Connell", kind:'person', party:true}, {text:'Wei Zhang', kind:'person', party:true},
        {text:'Lucia Fernandez', kind:'person', party:true}, {text:"Ms. O'Connell", kind:'person', party:true},
      ], {status:source === 'patterns' ? 'unavailable' : 'available'}));
      if (!result.ok) throw new Error(JSON.stringify(result.leaks));
      const [landlord, wei, lucia] = result.clauses[2]!.text.match(/\[[A-Z]+_[A-Z0-9]+\]/g)!;
      expect(new Set([landlord, wei, lucia]).size).toBe(3);
      expect(result.clauses[0]!.text).toContain(`between ${landlord} ("Landlord") and ${wei} and ${lucia} ("Tenants").`);
      expect(result.clauses[1]!.text).toContain(`${landlord} can be reached`);
      const restored = await unmask(docId, result.clauses.map(c => ({clauseId:c.id, risk:'low', explanation:c.text, redline:'', questions:[]})));
      expect(restored[0]!.explanation).toBe(texts[0]);
      expect(restored[2]!.explanation).toBe(texts[2]);
    });
    const texts = [
      'This Lease is between Margaret O\'Connell ("Landlord") and Wei Zhang and Lucia Fernandez ("Tenants").',
      "Landlord: Margaret O'Connell\nTenant: Wei Zhang\nTenant: Lucia Fernandez",
    ];
    it.each(['patterns', 'model'] as const)('keeps individual identities across preamble/signatures with %s', async source => {
      const docId = `coordinated-${source}`;
      const result = await mask(docId, texts.map((text, index) => ({ id: `c${index + 1}`, index, text })),
        fakeBridge([
          { text: "Margaret O'Connell", kind: 'person', party: true },
          { text: 'Wei Zhang and Lucia Fernandez', kind: 'person', party: true },
          { text: 'Wei Zhang', kind: 'person', party: true },
          { text: 'Lucia Fernandez', kind: 'person', party: true },
        ], { status: source === 'patterns' ? 'unavailable' : 'available' }));
      if (!result.ok) throw new Error(JSON.stringify(result.leaks));
      const tokens = result.clauses[1]!.text.match(/\[[A-Z]+_[A-Z0-9]+\]/g)!;
      expect(new Set(tokens).size).toBe(3);
      expect(result.clauses[0]!.text).toBe(`This Lease is between ${tokens[0]} ("Landlord") and ${tokens[1]} and ${tokens[2]} ("Tenants").`);
      const restored = await unmask(docId, result.clauses.map(clause => ({
        clauseId: clause.id, risk: 'low', explanation: clause.text, redline: '', questions: [],
      })));
      expect(restored.map(answer => answer.explanation)).toEqual(texts);
    });
    it('keeps an organization containing and intact alongside separate people', async () => {
      const texts = ['Baker and McKenzie LLP employs Wei Zhang and Lucia Fernandez.',
        'Name: Wei Zhang\nName: Lucia Fernandez'];
      const result = await mask('coordinated-organization', texts.map((text, index) => ({ id: `c${index + 1}`, index, text })),
        fakeBridge([{ text: 'Baker and McKenzie LLP', kind: 'organization', party: true }]));
      if (!result.ok) throw new Error(JSON.stringify(result.leaks));
      expect(result.clauses[0]!.text).toMatch(/^\[[A-Z]+_[A-Z0-9]+\] employs /);
      const restored = await unmask('coordinated-organization', result.clauses.map(clause => ({
        clauseId: clause.id, risk: 'low', explanation: clause.text, redline: '', questions: [],
      })));
      expect(restored.map(answer => answer.explanation)).toEqual(texts);
    });
    it.each(['patterns', 'model'] as const)('blocks ambiguous organization/person names with %s', async source => {
      const texts = ['Wei Zhang and Lucia Fernandez LLC employs Wei Zhang and Lucia Fernandez.',
        'Name: Wei Zhang\nName: Lucia Fernandez'];
      const result = await mask(`organization-collision-${source}`, texts.map((text, index) => ({ id: `c${index + 1}`, index, text })),
        fakeBridge([{ text: 'Wei Zhang and Lucia Fernandez LLC', kind: 'organization', party: true }],
          { status: source === 'patterns' ? 'unavailable' : 'available' }));
      expect(result.ok).toBe(false);
      if (result.ok) throw new Error('Ambiguous identities must not be approved.');
      expect(result.leaks).toContainEqual(expect.objectContaining({ clauseId: 'c1', reason: expect.stringContaining('Ambiguous organization') }));
    });
    it('requires review for an uncorroborated coordinated span instead of guessing identities', async () => {
      const result = await mask('coordinated-ambiguous', [{ id: 'c1', index: 0,
        text: 'Wei Zhang and Lucia Fernandez agree.' }], fakeBridge([
          { text: 'Wei Zhang and Lucia Fernandez', kind: 'person', party: true },
        ]));
      if (!result.ok) throw new Error(JSON.stringify(result.leaks));
      expect(result.needsReview).toBe(true);
      expect(result.clauses[0]!.text).not.toMatch(/Wei|Zhang|Lucia|Fernandez/);
    });
    it.each(['patterns', 'model'] as const)('does not resolve a titled person to a company short name with %s', async source => {
      const texts = ['Jordan Ltd. supplies parts.', 'Signed by Mr. Jordan for himself.'];
      const docId = `company-title-alias-${source}`;
      const result = await mask(docId, texts.map((text, index) => ({id:`c${index + 1}`, index, text})),
        fakeBridge([
          {text:'Jordan Ltd.', kind:'organization', party:false},
          {text:'Mr. Jordan', kind:'person', party:false},
        ], {status:source === 'patterns' ? 'unavailable' : 'available'}));
      if (!result.ok) throw new Error(JSON.stringify(result.leaks));
      expect(result.clauses.map(clause => clause.text)).toEqual([
        '[ORG_1] supplies parts.', 'Signed by [PERSON_1] for himself.',
      ]);
      const restored = await unmask(docId, result.clauses.map(clause => ({
        clauseId:clause.id, risk:'low', explanation:clause.text, redline:'', questions:[],
      })));
      expect(restored.map(clause => clause.explanation)).toEqual(texts);
    });
    it('reuses a unique full-person identity for the titled surname reported by the model', async () => {
      const texts = ["Margaret O'Connell agrees.", "Ms. O'Connell handles repairs."];
      const result = await mask('landlord-title-alias', texts.map((text, index) => ({ id: `c${index + 1}`, index, text })),
        fakeBridge([
          { text: "Margaret O'Connell", kind: 'person', party: true },
          { text: "Ms. O'Connell", kind: 'person', party: false },
        ]));
      if (!result.ok) throw new Error(JSON.stringify(result.leaks));
      const landlord = result.clauses[0]!.text.match(/\[[A-Z]+_[A-Z0-9]+\]/)![0];
      expect(result.clauses[1]!.text).toBe(`${landlord} handles repairs.`);
    });
  });

  it('keeps offer-letter pronouns when the model incorrectly reports Your as a party (#23)', async () => {
    const texts = [
      'Dear Samuel Osei, your manager is Dr. Anika Bose.',
      'Your start date is April 6, 2026.',
      'Your base salary is $148,000 per year.',
      'Your employment is at will.',
      'Yuri Petrov will contact Samuel Osei.',
    ];
    const result = await mask('offer-pronoun-regression',
      texts.map((text, index) => ({ id: `c${index + 1}`, index, text })), fakeBridge([
        { text: 'Your', kind: 'person', party: true },
        { text: 'Samuel Osei', kind: 'person', party: true },
        { text: 'Dr. Anika Bose', kind: 'person', party: false },
        { text: 'Yuri Petrov', kind: 'person', party: false },
      ]));
    if (!result.ok) throw new Error(JSON.stringify(result.leaks));
    const masked = result.clauses.map(clause => clause.text);
    expect(masked.slice(1, 4)).toEqual([
      'Your start date is [DATE_1].',
      'Your base salary is [AMOUNT_1] per year.',
      'Your employment is at will.',
    ]);
    expect(masked[0]).toContain('your manager');
    for (const name of ['Samuel', 'Osei', 'Anika', 'Bose', 'Yuri', 'Petrov']) {
      expect(masked.join(' ')).not.toContain(name);
    }
    const restored = await unmask('offer-pronoun-regression', result.clauses.map(clause => ({
      clauseId: clause.id, risk: 'low', explanation: clause.text, redline: '', questions: [],
    })));
    expect(restored.slice(1, 4).map(answer => answer.explanation)).toEqual(texts.slice(1, 4));
  });

  it('masks every sensitive detail with placeholders that stay the same across clauses', async () => {
    const result = await mask('doc-1', clauses, fakeBridge(model));
    if (!result.ok) throw new Error(JSON.stringify(result.leaks));

    expect(result.needsReview).toBe(false);
    expect(result.clauses.map((c) => c.text)).toEqual([
      'This Agreement is made on [DATE_1] between [PARTY_A] ("the Company") and [PARTY_B] ("Contractor").',
      "[PARTY_A]'s payment of [AMOUNT_1] is due to [PARTY_B] at [EMAIL_1] within 30 days. [PARTY_A] pays all fees.",
    ]);
    const sent = JSON.stringify(result);
    for (const value of SENSITIVE) expect(sent).not.toContain(value);
  });

  it('keeps the real values out of the ledger and encrypts them at rest', async () => {
    const result = await mask('doc-2', clauses, fakeBridge(model));
    if (!result.ok) throw new Error('blocked');

    expect(result.ledger).toContainEqual({ placeholder: '[PARTY_A]', kind: 'PARTY', clauseIds: ['c1', 'c2'] });
    expect(result.ledger.some((e) => e.placeholder.startsWith('[ORG'))).toBe(false); // Globex was never in the text

    const database = await openDB('clause-guard');
    const stored = await database.get('vaults', 'doc-2');
    database.close();
    const raw = new TextDecoder().decode(stored.data);
    for (const value of SENSITIVE) expect(raw).not.toContain(value);
  });

  it('falls back to patterns and asks for review when there is no on-device model', async () => {
    const result = await mask('doc-3', clauses, fakeBridge([], { status: 'unavailable' }));
    if (!result.ok) throw new Error('blocked');

    expect(result.needsReview).toBe(true);
    expect(result.clauses[0]!.text).toContain('[ORG_1]');
    expect(result.clauses[0]!.text).toContain('[NAME_1]');
    expect(result.clauses.map((c) => c.type)).toEqual([undefined, undefined]);
  });

  it('still masks names the on-device model misses', async () => {
    const texts = ['The landlord rents the unit to Wei Zhang and Lucia Fernandez.', 'Coastal Ridge Lending holds the deposit.'];
    const result = await mask('doc-9', texts.map((text, index) => ({ id: `c${index + 1}`, index, text })), fakeBridge([]));
    if (!result.ok) throw new Error(JSON.stringify(result.leaks));

    // An uncorroborated coordinated span is held for review rather than guessed.
    expect(result.needsReview).toBe(true);
    const sent = result.clauses.map((c) => c.text).join(' ');
    for (const name of ['Wei Zhang', 'Lucia Fernandez', 'Coastal Ridge']) expect(sent).not.toContain(name);
    expect(sent).toContain('The landlord rents the unit to');
  });

  it('masks a last name used on its own, as in "Smith\'s", without a model', async () => {
    const texts = ["Smith's obligations end when Jane Smith resigns.", 'Notices go to Smith by email.'];
    const result = await mask('doc-possessive', texts.map((text, index) => ({ id: `c${index + 1}`, index, text })), fakeBridge([], { status: 'unavailable' }));
    if (!result.ok) throw new Error(JSON.stringify(result.leaks));

    const [smith, jane] = [result.clauses[0]!.text, result.clauses[1]!.text];
    expect(`${smith} ${jane}`).not.toContain('Smith');
    expect(smith).toMatch(/^\[NAME_1\]'s obligations end when \[NAME_1\] resigns\.$/);
  });

  it('asks for review when the model finds a name the patterns could not see', async () => {
    const texts = ['Globex shall indemnify Initech.', 'Payment is due on receipt.'];
    const result = await mask('doc-model-only', texts.map((text, index) => ({ id: `c${index + 1}`, index, text })), fakeBridge([
      { text: 'Globex', kind: 'organization', party: true },
      { text: 'Initech', kind: 'organization', party: true },
    ]));
    if (!result.ok) throw new Error(JSON.stringify(result.leaks));

    expect(result.clauses[0]!.text).toBe('[PARTY_A] shall indemnify [PARTY_B].');
    expect(result.needsReview).toBe(true);
  });

  it('does not ask for review when the model only reports details the patterns also found', async () => {
    const texts = ['Notices go to 77 Willow Lane, Springfield, IL 62704 or legal@quillfeather.io.'];
    const result = await mask('doc-model-agrees', texts.map((text, index) => ({ id: `c${index + 1}`, index, text })), fakeBridge([
      { text: '77 Willow Lane', kind: 'address', party: false },
      { text: 'legal@quillfeather.io', kind: 'organization', party: false },
    ]));
    if (!result.ok) throw new Error(JSON.stringify(result.leaks));

    expect(result.needsReview).toBe(false);
  });

  it('does not ask for review when the model reports the domain of an email the patterns masked', async () => {
    const texts = ['Privacy questions go to privacy@halcyon-cloud.de within 30 days.'];
    const result = await mask('doc-model-domain', texts.map((text, index) => ({ id: `c${index + 1}`, index, text })), fakeBridge([
      { text: 'halcyon-cloud.de', kind: 'organization', party: true },
    ]));
    if (!result.ok) throw new Error(JSON.stringify(result.leaks));

    expect(result.clauses[0]!.text).toBe('Privacy questions go to [EMAIL_1] within 30 days.');
    expect(result.needsReview).toBe(false);
  });

  it('masks a private name inside the title of another document without a model', async () => {
    const texts = ['Sign the standard Northwind Inventions Agreement before your first day.'];
    const result = await mask('doc-named-title', texts.map((text, index) => ({ id: `c${index + 1}`, index, text })), fakeBridge([], { status: 'unavailable' }));
    if (!result.ok) throw new Error(JSON.stringify(result.leaks));

    expect(result.clauses[0]!.text).not.toContain('Northwind');
  });

  it.each([
    ['only inside a masked address', 'Isabel Mendoza, of 509 Juniper Court, Sacramento, CA 95818, guarantees the Note.', false],
    ['also on its own', 'Isabel Mendoza, of 509 Juniper Court, Sacramento, CA 95818, guarantees the Note. Disputes go to Sacramento.', true],
  ])('asks for review when the model reports a city found %s', async (_, text, review) => {
    const result = await mask(`doc-city-${review}`, [{ id: 'c1', index: 0, text }], fakeBridge([
      { text: 'Sacramento', kind: 'organization', party: false },
    ]));
    if (!result.ok) throw new Error(JSON.stringify(result.leaks));

    expect(result.clauses[0]!.text).not.toContain('Juniper');
    expect(result.needsReview).toBe(review);
  });

  it('keeps a role word readable when it is joined to a company by "and"', async () => {
    const texts = [
      'This Room Sublease is made between Siobhán Ní Bhriain ("Tenant") and Zoë Lefèvre ("Subtenant").',
      'Subtenant agrees to follow the head lease between Tenant and Kirkstall Lettings Ltd, which Subtenant has not seen.',
    ];
    const result = await mask('doc-role-coordination', texts.map((text, index) => ({ id: `c${index + 1}`, index, text })), fakeBridge([], { status: 'unavailable' }));
    if (!result.ok) throw new Error(JSON.stringify(result.leaks));

    expect(result.clauses[0]!.text).toContain('("Tenant")');
    expect(result.clauses[1]!.text).toMatch(/between Tenant and \[ORG_\d+\]/);
    expect(result.clauses.map(c => c.text).join(' ')).not.toMatch(/Kirkstall|Siobhán|Zoë/);
  });

  it('labels each masked clause with the type the on-device model gives it, in one call per clause', async () => {
    const working = fakeBridge(model);
    const prompts: string[] = [];
    const bridge: AiBridge = {
      ...working,
      onDevice: (prompt, schema) => {
        prompts.push(prompt);
        return working.onDevice(prompt, schema);
      },
    };
    const result = await mask('doc-7', clauses, bridge);
    if (!result.ok) throw new Error('blocked');
    expect(result.clauses.map((c) => c.type)).toEqual(['payment', 'payment']);
    expect(prompts).toHaveLength(clauses.length);
  });

  it('still masks, without types, when the model gives no valid type', async () => {
    const result = await mask('doc-8', clauses, fakeBridge(model, { type: 'banana' }));
    if (!result.ok) throw new Error('blocked');

    expect(result.needsReview).toBe(false);
    expect(result.clauses[0]!.text).toContain('[PARTY_A]');
    expect(result.clauses.map((c) => c.type)).toEqual([undefined, undefined]);
    // The model still read both clauses, even though it gave no usable type.
    expect(result.modelReadClauses).toBe(2);
  });

  describe('reports how many clauses the on-device model read', () => {
    const failing = (failOn: (call: number) => boolean): AiBridge => {
      const working = fakeBridge(model);
      let call = 0;
      return { ...working, onDevice: async (prompt, schema) => {
        if (failOn(call++)) throw new Error('On-device generation failed.');
        return working.onDevice(prompt, schema);
      } };
    };

    it('0 when the platform has no model', async () => {
      const result = await mask('doc-read-none', clauses, fakeBridge([], { status: 'unavailable' }));
      if (!result.ok) throw new Error('blocked');
      expect(result.modelReadClauses).toBe(0);
    });

    it('0 when the platform says the model is ready but every call fails', async () => {
      const result = await mask('doc-read-fail', clauses, failing(() => true));
      if (!result.ok) throw new Error('blocked');
      expect(result.modelReadClauses).toBe(0);
      expect(result.needsReview).toBe(true);
    });

    it('counts only the clauses that succeeded when some calls fail', async () => {
      const result = await mask('doc-read-partial', clauses, failing(call => call === 1));
      if (!result.ok) throw new Error('blocked');
      expect(result.modelReadClauses).toBe(1);
      expect(result.needsReview).toBe(true);
    });

    it('does not count a clause when a later chunk fails after an earlier model call succeeded', async () => {
      let calls = 0;
      const bridge: AiBridge = { ...fakeBridge([]), onDevice: async () => {
        calls++;
        if (calls === 2) throw new Error('Synthetic second chunk failure');
        return '{"entities":[],"type":"other"}';
      } };
      const text = 'Payment is due upon receipt. '.repeat(100);
      const result = await mask('doc-read-incomplete-chunk', [{ id: 'c1', index: 0, text }], bridge);
      if (!result.ok) throw new Error('blocked');
      expect(calls).toBe(2);
      expect(result.modelReadClauses).toBe(0);
      expect(result.needsReview).toBe(true);
    });

    it('does not count an unusable model response as a complete read', async () => {
      const result = await mask('doc-read-invalid', clauses, fakeBridge([], { answer: '{"type":"other"}' }));
      if (!result.ok) throw new Error('blocked');
      expect(result.modelReadClauses).toBe(0);
      expect(result.needsReview).toBe(true);
    });

    it('every clause when the model works, including when review is still needed', async () => {
      const texts = ['Globex shall indemnify Initech.', 'Payment is due on receipt.'];
      const result = await mask('doc-read-all', texts.map((text, index) => ({ id: `c${index + 1}`, index, text })), fakeBridge([
        { text: 'Globex', kind: 'organization', party: true },
      ]));
      if (!result.ok) throw new Error(JSON.stringify(result.leaks));
      expect(result.needsReview).toBe(true);
      expect(result.modelReadClauses).toBe(2);
    });
  });

  it('gives a defined short form and a first name the placeholder of the full name, but leaves the word "will"', async () => {
    const texts = [
      'This Agreement is between Northwind Analytics, Inc. ("Northwind") and Mr. Will Turner ("Consultant").',
      'Northwind will pay Will within 30 days.',
    ];
    const result = await mask('doc-5', texts.map((text, index) => ({ id: `c${index + 1}`, index, text })), fakeBridge([], { status: 'unavailable' }));
    if (!result.ok) throw new Error(JSON.stringify(result.leaks));

    expect(result.clauses.map((c) => c.text)).toEqual([
      'This Agreement is between [ORG_1] ("[ORG_1]") and [PERSON_1] ("Consultant").',
      '[ORG_1] will pay [PERSON_1] within 30 days.',
    ]);
  });

  it('leaves "Your" alone when the model reports it as a name, and still masks real names (#23)', async () => {
    const texts = [
      'Quillfeather Software Corp. is pleased to offer you the position, reporting to Dr. Anika Bose. Your start date is April 6, 2026.',
      '1. Compensation. Your base salary is $148,000 per year.',
      '5. At-Will Employment. Your employment is at will. You may resign at any time.',
    ];
    const model = [
      { text: 'Your', kind: 'person', party: true },
      { text: 'You', kind: 'person', party: true },
      { text: 'Quillfeather Software Corp.', kind: 'organization', party: true },
      { text: 'Dr. Anika Bose', kind: 'person', party: true },
    ];
    const result = await mask('doc-14', texts.map((text, index) => ({ id: `c${index + 1}`, index, text })), fakeBridge(model));
    if (!result.ok) throw new Error(JSON.stringify(result.leaks));

    const [first, second, third] = result.clauses.map((c) => c.text);
    expect(first).toContain('Your start date is [DATE_1].');
    expect(second).toContain('Your base salary is');
    expect(third).toContain('Your employment is at will. You may resign');
    expect(first).not.toMatch(/Quillfeather|Anika|Bose/);
  });

  describe('"Exhibit A. Adebayo" (#20)', () => {
    const texts = [
      'This agreement is between Larkspur Media Group Ltd ("Client") and Okonkwo Adebayo ("Contractor").',
      '1. Services. Contractor will build the app as described in Exhibit A. Adebayo will report to Hannah Kowalczyk, Head of Product.',
      'CONTRACTOR\nBy: Okonkwo Adebayo',
    ];
    const contract = texts.map((text, index) => ({ id: `c${index + 1}`, index, text }));

    const expectKeptReference = (result: Awaited<ReturnType<typeof mask>>) => {
      if (!result.ok) throw new Error(JSON.stringify(result.leaks));
      const contractor = result.clauses[2]!.text.replace('CONTRACTOR\nBy: ', '');
      expect(result.clauses[1]!.text).toMatch(/^1\. Services\. Contractor will build the app as described in Exhibit A\. /);
      expect(result.clauses[1]!.text).toContain(`Exhibit A. ${contractor} will report to`);
      expect(result.clauses[0]!.text).toContain(`and ${contractor} ("Contractor")`);
    };

    it('keeps the reference and the sentence end, and gives Adebayo the contractor placeholder, without the model', async () => {
      expectKeptReference(await mask('doc-12', contract, fakeBridge([], { status: 'unavailable' })));
    });

    it('does the same when the model reports the reference as part of the name', async () => {
      const model = [
        { text: 'Okonkwo Adebayo', kind: 'person', party: true },
        { text: 'Exhibit A. Adebayo', kind: 'person', party: false },
        { text: 'A. Adebayo', kind: 'person', party: false },
      ];
      expectKeptReference(await mask('doc-13', contract, fakeBridge(model)));
    });
  });

  describe('co-tenants named together and apart (#22)', () => {
    const texts = [
      'This Lease is made on January 15, 2026 between Margaret O\'Connell ("Landlord") and Wei Zhang and Lucia Fernandez ("Tenants").',
      '5. Maintenance. Tenants must report needed repairs promptly. Ms. O\'Connell can be reached at (503) 555-0187.',
      'Landlord: Margaret O\'Connell\nTenant: Wei Zhang\nTenant: Lucia Fernandez',
    ];
    const contract = texts.map((text, index) => ({ id: `c${index + 1}`, index, text }));

    async function expectEachPersonOwnPlaceholder(docId: string, bridge: AiBridge) {
      const result = await mask(docId, contract, bridge);
      if (!result.ok) throw new Error(JSON.stringify(result.leaks));
      const [preamble, maintenance, signatures] = result.clauses.map((c) => c.text);
      const [landlord, wei, lucia] = signatures!.match(/\[[A-Z]+_[A-Z0-9]+\]/g)!;

      expect(new Set([landlord, wei, lucia]).size).toBe(3);
      expect(preamble).toContain(`between ${landlord} ("Landlord") and ${wei} and ${lucia} ("Tenants").`);
      expect(maintenance).toContain(`${landlord} can be reached`);

      // Restoring the preamble gives back each tenant exactly once.
      const [restored] = await unmask(docId, [
        { clauseId: 'c1', risk: 'low', explanation: preamble!, redline: '', questions: [] },
      ]);
      expect(restored!.explanation).toBe(texts[0]);
    }

    it('without the model', async () => {
      await expectEachPersonOwnPlaceholder('doc-15', fakeBridge([], { status: 'unavailable' }));
    });

    it('with the model reporting each person', async () => {
      const people = [
        { text: "Margaret O'Connell", kind: 'person', party: true },
        { text: 'Wei Zhang', kind: 'person', party: true },
        { text: 'Lucia Fernandez', kind: 'person', party: true },
        { text: "Ms. O'Connell", kind: 'person', party: true },
      ];
      await expectEachPersonOwnPlaceholder('doc-16', fakeBridge(people));
    });

    it('keeps a company name that contains "and" whole', async () => {
      const text = 'Payments go to Barnes and Noble Booksellers LLC ("Supplier") and to Wei Zhang.';
      const result = await mask('doc-17', [{ id: 'c1', index: 0, text }], fakeBridge([], { status: 'unavailable' }));
      if (!result.ok) throw new Error(JSON.stringify(result.leaks));
      expect(result.clauses[0]!.text).toMatch(/^Payments go to \[[A-Z]+_[A-Z0-9]+\] \("Supplier"\) and to \[[A-Z]+_[A-Z0-9]+\]\.$/);
    });
  });

  it('gives a company written short, or after "For" in a signature block, the placeholder of its full name', async () => {
    const texts = [
      'Payments go to Coastal Ridge Credit Union ("Lender") and Halcyon Cloud Systems GmbH ("Provider").',
      'The account is held at Coastal Ridge.',
      'For Halcyon Cloud Systems GmbH: Stefan Brandt',
    ];
    const result = await mask('doc-10', texts.map((text, index) => ({ id: `c${index + 1}`, index, text })), fakeBridge([], { status: 'unavailable' }));
    if (!result.ok) throw new Error(JSON.stringify(result.leaks));

    const [first, second, third] = result.clauses.map((c) => c.text);
    const [lender, provider] = first!.match(/\[[A-Z]+_\d+\]/g)!;
    expect(second).toBe(`The account is held at ${lender}.`);
    expect(third).toContain(`For ${provider}:`);
  });

  it('gives a last name two people share a placeholder of its own', async () => {
    const text = 'Rafael Mendoza borrows the money and Isabel Mendoza guarantees it. Rafael pays monthly, and Mendoza pays the costs.';
    const people = [
      { text: 'Rafael Mendoza', kind: 'person', party: false },
      { text: 'Isabel Mendoza', kind: 'person', party: false },
    ];
    const result = await mask('doc-11', [{ id: 'c1', index: 0, text }], fakeBridge(people));
    if (!result.ok) throw new Error(JSON.stringify(result.leaks));

    const sent = result.clauses[0]!.text;
    const [rafael, isabel, rafaelAgain, surname] = sent.match(/\[[A-Z]+_\d+\]/g)!;
    expect(sent).not.toMatch(/Mendoza|Rafael|Isabel/);
    expect(rafaelAgain).toBe(rafael);
    expect(new Set([rafael, isabel, surname]).size).toBe(3);
  });

  it('falls back the same way when the model answers with garbage', async () => {
    const result = await mask('doc-4', clauses, fakeBridge([], { answer: 'Sure! Here are the names:' }));
    if (!result.ok) throw new Error('blocked');
    expect(result.needsReview).toBe(true);
  });

});

describe('leakCheck', () => {
  it('blocks text that still holds a known value or a pattern match', () => {
    const result = leakCheck([{ id: 'c1', text: '[PARTY_A] pays Dana Reyes at dana@reyes.dev.' }], ['Dana Reyes']);
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.leaks.map((l) => l.reason)).toEqual(['Known sensitive value', 'Unmasked email']);
  });

  it('passes text that holds only placeholders', () => {
    const result = leakCheck([{ id: 'c1', text: '[PARTY_A] pays [AMOUNT_1] by [DATE_1].' }], ['Dana Reyes', '$12,500']);
    expect(result.ok).toBe(true);
  });
});

describe('unmask', () => {
  it('restores real values and leaves placeholders it never issued', async () => {
    const result = await mask('doc-6', clauses, fakeBridge(model));
    if (!result.ok) throw new Error('blocked');

    const analysis: Analysis = {
      clauseId: 'c2',
      risk: 'medium',
      explanation: '[PARTY_A] must pay [AMOUNT_1] to [PARTY_B].',
      redline: 'Ask [PARTY_A] to pay within 15 days.',
      questions: ['Can [PARTY_C] be added?'],
    };
    const [restored] = await unmask('doc-6', [analysis]);
    expect(restored).toEqual({
      ...analysis,
      explanation: 'Acme Corp must pay $12,500 to Dana Reyes.',
      redline: 'Ask Acme Corp to pay within 15 days.',
      questions: ['Can [PARTY_C] be added?'],
    });
  });

  it('refuses a document it has no vault for', async () => {
    await expect(unmask('missing', [])).rejects.toThrow('No vault');
  });
});

describe('readClause', () => {
  it('drops role words, section titles and bare places the model reports', async () => {
    const text = '3. Service Levels. The Tenants, Wei Zhang, rent 2210 Cedar Avenue under the laws of Oregon.';
    const bridge = fakeBridge([
      { text: 'Service Levels', kind: 'organization', party: false },
      { text: 'Tenants', kind: 'organization', party: true },
      { text: 'Oregon', kind: 'address', party: false },
      { text: 'Wei Zhang', kind: 'person', party: true },
      { text: '2210 Cedar Avenue', kind: 'address', party: false },
    ]);
    const reading = await readClause(bridge, { id: 'c1', index: 0, text });
    expect(reading.entities.map((e) => e.value)).toEqual(['Wei Zhang', '2210 Cedar Avenue']);
    expect(reading.type).toBe('payment');
  });

  it('drops places of law the model reports as organizations', async () => {
    const text = 'Halcyon Cloud, a Delaware corporation, agrees that the laws of the Netherlands apply and the courts of Amsterdam decide.';
    const bridge = fakeBridge([
      { text: 'Halcyon Cloud', kind: 'organization', party: true },
      { text: 'Delaware', kind: 'organization', party: false },
      { text: 'Netherlands', kind: 'organization', party: true },
      { text: 'Amsterdam', kind: 'organization', party: true },
    ]);
    expect((await readClause(bridge, { id: 'c1', index: 0, text })).entities.map((e) => e.value)).toEqual(['Halcyon Cloud']);
  });
});

describe('classify', () => {
  it('returns one type per clause and turns unreadable answers into "other"', async () => {
    expect(await classify(fakeBridge([]), clauses)).toEqual(['payment', 'payment']);
    expect(await classify(fakeBridge([], { answer: 'no idea' }), clauses)).toEqual(['other', 'other']);
  });
});
