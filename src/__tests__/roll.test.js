const {
  rollD6,
  roll2d6,
  lookupSkill,
  handleRollSkill,
  buildHelpMessage,
  handleMessage,
} = require('../commands/roll');

const { SKILL_TABLES, resolveCategory } = require('../data/skills');

// ─── resolveCategory ────────────────────────────────────────────────────────

describe('resolveCategory', () => {
  test('returns the key itself for full category names', () => {
    expect(resolveCategory('general')).toBe('general');
    expect(resolveCategory('agility')).toBe('agility');
    expect(resolveCategory('passing')).toBe('passing');
    expect(resolveCategory('strength')).toBe('strength');
    expect(resolveCategory('mutation')).toBe('mutation');
  });

  test('is case-insensitive', () => {
    expect(resolveCategory('General')).toBe('general');
    expect(resolveCategory('STRENGTH')).toBe('strength');
  });

  test('resolves single-letter abbreviations', () => {
    expect(resolveCategory('g')).toBe('general');
    expect(resolveCategory('a')).toBe('agility');
    expect(resolveCategory('p')).toBe('passing');
    expect(resolveCategory('s')).toBe('strength');
    expect(resolveCategory('m')).toBe('mutation');
  });

  test('resolves short aliases', () => {
    expect(resolveCategory('gen')).toBe('general');
    expect(resolveCategory('agi')).toBe('agility');
    expect(resolveCategory('str')).toBe('strength');
    expect(resolveCategory('mut')).toBe('mutation');
    expect(resolveCategory('pass')).toBe('passing');
  });

  test('returns undefined for unknown categories', () => {
    expect(resolveCategory('unknown')).toBeUndefined();
    expect(resolveCategory('')).toBeUndefined();
    expect(resolveCategory(undefined)).toBeUndefined();
  });
});

// ─── SKILL_TABLES completeness ───────────────────────────────────────────────

describe('SKILL_TABLES', () => {
  const categories = Object.keys(SKILL_TABLES);

  test('has exactly five categories', () => {
    expect(categories).toHaveLength(5);
    expect(categories).toEqual(
      expect.arrayContaining(['general', 'agility', 'passing', 'strength', 'mutation'])
    );
  });

  test.each(categories)('%s table has exactly 6 rows with 2 skills each (12 skills total)', (cat) => {
    const table = SKILL_TABLES[cat];
    expect(Array.isArray(table.rows)).toBe(true);
    expect(table.rows).toHaveLength(6);
    table.rows.forEach((row, i) => {
      expect(Array.isArray(row)).toBe(true);
      expect(row).toHaveLength(2);
      expect(typeof row[0]).toBe('string');
      expect(typeof row[1]).toBe('string');
    });
  });

  test.each(categories)('%s table exposes name and abbreviation', (cat) => {
    const table = SKILL_TABLES[cat];
    expect(typeof table.name).toBe('string');
    expect(typeof table.abbreviation).toBe('string');
    expect(table.abbreviation).toHaveLength(1);
  });
});

// ─── rollD6 ──────────────────────────────────────────────────────────────────

describe('rollD6', () => {
  test('always returns an integer between 1 and 6', () => {
    for (let i = 0; i < 1000; i++) {
      const result = rollD6();
      expect(result).toBeGreaterThanOrEqual(1);
      expect(result).toBeLessThanOrEqual(6);
      expect(Number.isInteger(result)).toBe(true);
    }
  });
});

// ─── roll2d6 ─────────────────────────────────────────────────────────────────

describe('roll2d6', () => {
  test('returns die1 and die2 independently', () => {
    const { die1, die2 } = roll2d6();
    expect(die1).toBeGreaterThanOrEqual(1);
    expect(die1).toBeLessThanOrEqual(6);
    expect(die2).toBeGreaterThanOrEqual(1);
    expect(die2).toBeLessThanOrEqual(6);
  });

  test('does not return a total property', () => {
    const result = roll2d6();
    expect(result.total).toBeUndefined();
  });

  test('uses a supplied custom die roller', () => {
    const fixed = () => 3;
    const result = roll2d6(fixed);
    expect(result).toEqual({ die1: 3, die2: 3 });
  });

  test('each die is between 1 and 6', () => {
    for (let i = 0; i < 500; i++) {
      const { die1, die2 } = roll2d6();
      expect(die1).toBeGreaterThanOrEqual(1);
      expect(die1).toBeLessThanOrEqual(6);
      expect(die2).toBeGreaterThanOrEqual(1);
      expect(die2).toBeLessThanOrEqual(6);
    }
  });
});

// ─── lookupSkill ─────────────────────────────────────────────────────────────

describe('lookupSkill', () => {
  // Two-step: die1 (1–6) picks the row; die2 (1–3 → col 0, 4–6 → col 1)

  test('die1=1, die2=1 returns first skill of row 1', () => {
    expect(lookupSkill('general', 1, 1)).toBe('Block');
  });

  test('die1=1, die2=6 returns second skill of row 1', () => {
    expect(lookupSkill('general', 1, 6)).toBe('Dauntless');
  });

  test('die2 boundary: 1–3 picks first skill', () => {
    expect(lookupSkill('general', 1, 1)).toBe('Block');
    expect(lookupSkill('general', 1, 2)).toBe('Block');
    expect(lookupSkill('general', 1, 3)).toBe('Block');
  });

  test('die2 boundary: 4–6 picks second skill', () => {
    expect(lookupSkill('general', 1, 4)).toBe('Dauntless');
    expect(lookupSkill('general', 1, 5)).toBe('Dauntless');
    expect(lookupSkill('general', 1, 6)).toBe('Dauntless');
  });

  test('die1=6 picks the last row', () => {
    expect(lookupSkill('general', 6, 1)).toBe('Tackle');
    expect(lookupSkill('general', 6, 6)).toBe('Wrestle');
  });

  test('known skills across all categories', () => {
    expect(lookupSkill('strength', 4, 1)).toBe('Mighty Blow (+1)');
    expect(lookupSkill('mutation', 6, 6)).toBe('Very Long Legs');
    expect(lookupSkill('agility', 3, 2)).toBe('Leap');
    expect(lookupSkill('passing', 1, 5)).toBe('Cannoneer');
  });

  test('returns null for unknown category', () => {
    expect(lookupSkill('unknown', 1, 1)).toBeNull();
  });

  test('returns null for out-of-range die1', () => {
    expect(lookupSkill('general', 0, 3)).toBeNull();
    expect(lookupSkill('general', 7, 3)).toBeNull();
  });

  test('returns null for out-of-range die2', () => {
    expect(lookupSkill('general', 1, 0)).toBeNull();
    expect(lookupSkill('general', 1, 7)).toBeNull();
  });
});

// ─── handleRollSkill ─────────────────────────────────────────────────────────

describe('handleRollSkill', () => {
  test('returns success=true and a message for a valid category', () => {
    const result = handleRollSkill('general');
    expect(result.success).toBe(true);
    expect(result.message).toMatch(/General Skills/);
    expect(result.message).toMatch(/Step 1/);
    expect(result.message).toMatch(/Step 2/);
  });

  test('shows both skills of the selected pair in Step 1', () => {
    // die1=1 → general row 1 = ['Block', 'Dauntless']
    // die2=2 → 1–3 → Block
    let callCount = 0;
    const roller = () => (++callCount === 1 ? 1 : 2);
    const result = handleRollSkill('general', roller);
    expect(result.success).toBe(true);
    expect(result.message).toMatch(/Block · Dauntless/);
    expect(result.message).toContain('*Block*');
  });

  test('die2 4–6 selects the second skill of the pair', () => {
    // die1=1 → ['Block', 'Dauntless'], die2=5 → Dauntless
    let callCount = 0;
    const roller = () => (++callCount === 1 ? 1 : 5);
    const result = handleRollSkill('general', roller);
    expect(result.message).toContain('*Dauntless*');
    expect(result.message).toMatch(/\(4–6\)/);
  });

  test('die2 1–3 label appears in output', () => {
    let callCount = 0;
    const roller = () => (++callCount === 1 ? 1 : 2);
    const { message } = handleRollSkill('general', roller);
    expect(message).toMatch(/\(1–3\)/);
  });

  test('supports abbreviation "g" for general', () => {
    // die1=3, die2=1 → general row 3 = ['Frenzy', 'Kick'] → Frenzy
    let callCount = 0;
    const roller = () => (++callCount === 1 ? 3 : 1);
    const result = handleRollSkill('g', roller);
    expect(result.success).toBe(true);
    expect(result.message).toContain('Frenzy');
  });

  test('returns success=false and a helpful error for unknown category', () => {
    const result = handleRollSkill('unknown');
    expect(result.success).toBe(false);
    expect(result.message).toMatch(/Unknown skill category/);
    expect(result.message).toMatch(/general/);
  });

  // [category, die1, die2, expectedSkill]
  test.each([
    ['agility',  1, 1, 'Catch'],
    ['passing',  4, 1, 'Leader'],
    ['strength', 3, 1, 'Guard'],
    ['mutation', 6, 6, 'Very Long Legs'],
  ])('%s: die1=%d, die2=%d → "%s"', (cat, d1, d2, expectedSkill) => {
    let callCount = 0;
    const roller = () => (++callCount === 1 ? d1 : d2);
    const result = handleRollSkill(cat, roller);
    expect(result.success).toBe(true);
    expect(result.message).toContain(expectedSkill);
  });
});

// ─── buildHelpMessage ────────────────────────────────────────────────────────

describe('buildHelpMessage', () => {
  test('contains all category names', () => {
    const help = buildHelpMessage();
    expect(help).toMatch(/general/i);
    expect(help).toMatch(/agility/i);
    expect(help).toMatch(/passing/i);
    expect(help).toMatch(/strength/i);
    expect(help).toMatch(/mutation/i);
  });

  test('contains usage example', () => {
    const help = buildHelpMessage();
    expect(help).toMatch(/roll skill general/);
  });

  test('explains the 2-step mechanic', () => {
    const help = buildHelpMessage();
    expect(help).toMatch(/Die 1/);
    expect(help).toMatch(/Die 2/);
  });
});

// ─── handleMessage ───────────────────────────────────────────────────────────

describe('handleMessage', () => {
  test('returns help message for "help"', () => {
    const reply = handleMessage('help');
    expect(reply).toMatch(/WhatsRobbl/);
    expect(reply).toMatch(/roll skill/);
  });

  test('returns help message for "!help"', () => {
    const reply = handleMessage('!help');
    expect(reply).toMatch(/WhatsRobbl/);
  });

  test('handles "roll skill general" (lowercase)', () => {
    // die1=3, die2=1 → row 3 = ['Frenzy', 'Kick'] → Frenzy
    let callCount = 0;
    const roller = () => (++callCount === 1 ? 3 : 1);
    const reply = handleMessage('roll skill general', roller);
    expect(reply).toMatch(/General Skills/);
    expect(reply).toContain('Frenzy');
  });

  test('handles "!roll skill strength" (with bang prefix)', () => {
    // die1=3, die2=1 → strength row 3 = ['Guard', 'Juggernaut'] → Guard
    let callCount = 0;
    const roller = () => (++callCount === 1 ? 3 : 1);
    const reply = handleMessage('!roll skill strength', roller);
    expect(reply).toMatch(/Strength Skills/);
    expect(reply).toContain('Guard');
  });

  test('handles uppercase and mixed-case input', () => {
    // die1=1, die2=1 → mutation row 1 = ['Big Hand', 'Claws'] → Big Hand
    let callCount = 0;
    const roller = () => (++callCount === 1 ? 1 : 1);
    const reply = handleMessage('ROLL SKILL Mutation', roller);
    expect(reply).toMatch(/Mutation Skills/);
    expect(reply).toContain('Big Hand');
  });

  test('handles abbreviation in command', () => {
    const reply = handleMessage('roll skill a');
    expect(reply).toMatch(/Agility Skills/);
  });

  test('returns null for unrecognised messages', () => {
    expect(handleMessage('hello')).toBeNull();
    expect(handleMessage('random text')).toBeNull();
    expect(handleMessage('')).toBeNull();
    expect(handleMessage(undefined)).toBeNull();
  });
});

