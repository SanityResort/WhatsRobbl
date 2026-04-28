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

  test.each(categories)('%s table has exactly 11 skills (2–12)', (cat) => {
    const table = SKILL_TABLES[cat];
    const keys = Object.keys(table.skills).map(Number);
    expect(keys).toHaveLength(11);
    for (let i = 2; i <= 12; i++) {
      expect(table.skills[i]).toBeDefined();
      expect(typeof table.skills[i]).toBe('string');
    }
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
  test('total equals die1 + die2', () => {
    const { die1, die2, total } = roll2d6();
    expect(total).toBe(die1 + die2);
  });

  test('uses a supplied custom die roller', () => {
    const fixed = () => 3;
    const result = roll2d6(fixed);
    expect(result).toEqual({ die1: 3, die2: 3, total: 6 });
  });

  test('total is between 2 and 12', () => {
    for (let i = 0; i < 500; i++) {
      const { total } = roll2d6();
      expect(total).toBeGreaterThanOrEqual(2);
      expect(total).toBeLessThanOrEqual(12);
    }
  });
});

// ─── lookupSkill ─────────────────────────────────────────────────────────────

describe('lookupSkill', () => {
  test('returns the correct skill for known category and total', () => {
    expect(lookupSkill('general', 2)).toBe('Block');
    expect(lookupSkill('general', 7)).toBe('Kick');
    expect(lookupSkill('general', 12)).toBe('Wrestle');
    expect(lookupSkill('strength', 8)).toBe('Mighty Blow (+1)');
    expect(lookupSkill('mutation', 7)).toBe('Horns');
  });

  test('returns null for unknown category', () => {
    expect(lookupSkill('unknown', 7)).toBeNull();
  });

  test('returns null for out-of-range total', () => {
    expect(lookupSkill('general', 1)).toBeNull();
    expect(lookupSkill('general', 13)).toBeNull();
  });
});

// ─── handleRollSkill ─────────────────────────────────────────────────────────

describe('handleRollSkill', () => {
  test('returns success=true and a message for a valid category', () => {
    const result = handleRollSkill('general');
    expect(result.success).toBe(true);
    expect(result.message).toMatch(/General Skills/);
    expect(result.message).toMatch(/Roll:/);
    expect(result.message).toMatch(/Result:/);
  });

  test('uses a custom die roller and reflects the dice values in the message', () => {
    const result = handleRollSkill('general', () => 4);
    expect(result.success).toBe(true);
    expect(result.message).toMatch(/\[4\] \+ \[4\] = \*8\*/);
    expect(result.message).toContain('Pro');
  });

  test('supports abbreviation "g" for general', () => {
    // Each die returns 3 → total=6 → Frenzy
    const result = handleRollSkill('g', () => 3);
    expect(result.success).toBe(true);
    expect(result.message).toContain('Frenzy');
  });

  test('returns success=false and a helpful error for unknown category', () => {
    const result = handleRollSkill('unknown');
    expect(result.success).toBe(false);
    expect(result.message).toMatch(/Unknown skill category/);
    expect(result.message).toMatch(/general/);
  });

  // Each entry: [category, dieValue (each die), expectedTotal, expectedSkill]
  test.each([
    ['agility',  1, 2,  'Catch'],
    ['passing',  4, 8,  'Leader'],
    ['strength', 3, 6,  'Guard'],
    ['mutation', 6, 12, 'Two Heads'],
  ])('%s category with each die=%d (total=%d) returns "%s"', (cat, dieVal, total, expectedSkill) => {
    const result = handleRollSkill(cat, () => dieVal);
    expect(result.success).toBe(true);
    expect(result.message).toContain(`*${total}*`);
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
    // Each die returns 3 → total=6 → Frenzy
    const reply = handleMessage('roll skill general', () => 3);
    expect(reply).toMatch(/General Skills/);
    expect(reply).toContain('Frenzy');
  });

  test('handles "!roll skill strength" (with bang prefix)', () => {
    // Each die returns 3 → total=6 → Guard
    const reply = handleMessage('!roll skill strength', () => 3);
    expect(reply).toMatch(/Strength Skills/);
    expect(reply).toContain('Guard');
  });

  test('handles uppercase and mixed-case input', () => {
    // Each die returns 1 → total=2 → Big Hand
    const reply = handleMessage('ROLL SKILL Mutation', () => 1);
    expect(reply).toMatch(/Mutation Skills/);
    expect(reply).toContain('Big Hand');
  });

  test('handles abbreviation in command', () => {
    const reply = handleMessage('roll skill a', () => 1);
    expect(reply).toMatch(/Agility Skills/);
  });

  test('returns null for unrecognised messages', () => {
    expect(handleMessage('hello')).toBeNull();
    expect(handleMessage('random text')).toBeNull();
    expect(handleMessage('')).toBeNull();
    expect(handleMessage(undefined)).toBeNull();
  });
});
