/**
 * Blood Bowl Season 3 (BB2020) Skill Tables
 *
 * Selection uses the official two-step D6 mechanic from the rulebook:
 *   Step 1 – Roll Die 1 (D6, 1–6): selects which skill pair (row) from the table.
 *   Step 2 – Roll Die 2 (D6, 1–6): 1–3 = first skill of the pair,
 *                                   4–6 = second skill of the pair.
 *
 * Each table therefore contains exactly 12 skills (6 rows × 2 per row),
 * every skill having an equal probability of 1/12.
 *
 * Source: Blood Bowl Second Season Edition rulebook, p. 74.
 */

const SKILL_TABLES = {
  general: {
    name: 'General',
    abbreviation: 'G',
    // rows[0] = Die 1 result 1, rows[1] = Die 1 result 2, …, rows[5] = Die 1 result 6
    // Each pair: [die2 1–3 skill, die2 4–6 skill]
    rows: [
      ['Block',           'Dauntless'],
      ['Dirty Player (+1)', 'Fend'],
      ['Frenzy',          'Kick'],
      ['Pro',             'Shadowing'],
      ['Strip Ball',      'Sure Hands'],
      ['Tackle',          'Wrestle'],
    ],
  },
  agility: {
    name: 'Agility',
    abbreviation: 'A',
    rows: [
      ['Catch',           'Dodge'],
      ['Diving Catch',    'Diving Tackle'],
      ['Leap',            'Safe Pair of Hands'],
      ['Side Step',       'Sneaky Git'],
      ['Sprint',          'Sure Feet'],
      ['Jump Up',         'Defensive'],
    ],
  },
  passing: {
    name: 'Passing',
    abbreviation: 'P',
    rows: [
      ['Accurate',        'Cannoneer'],
      ['Cloud Burster',   'Dump-Off'],
      ['Fumblerooskie',   'Hail Mary Pass'],
      ['Leader',          'Nerves of Steel'],
      ['On the Ball',     'Pass'],
      ['Running Pass',    'Safe Pass'],
    ],
  },
  strength: {
    name: 'Strength',
    abbreviation: 'S',
    rows: [
      ['Arm Bar',         'Brawler'],
      ['Break Tackle',    'Grab'],
      ['Guard',           'Juggernaut'],
      ['Mighty Blow (+1)', 'Multiple Block'],
      ['Pile Driver',     'Stand Firm'],
      ['Strong Arm',      'Thick Skull'],
    ],
  },
  mutation: {
    name: 'Mutation',
    abbreviation: 'M',
    rows: [
      ['Big Hand',        'Claws'],
      ['Disturbing Presence', 'Extra Arms'],
      ['Foul Appearance', 'Horns'],
      ['Iron Hard Skin',  'Monstrous Mouth'],
      ['Prehensile Tail', 'Tentacles'],
      ['Two Heads',       'Very Long Legs'],
    ],
  },
};

/**
 * Map of shorthand aliases to canonical table keys.
 * Accepts single-letter abbreviations and common alternate spellings.
 */
const TABLE_ALIASES = {
  g: 'general',
  a: 'agility',
  p: 'passing',
  s: 'strength',
  m: 'mutation',
  mut: 'mutation',
  pass: 'passing',
  str: 'strength',
  agi: 'agility',
  gen: 'general',
};

/**
 * Resolve a user-supplied category string to a canonical table key.
 * Returns undefined when the category is not recognised.
 *
 * @param {string} input
 * @returns {string|undefined}
 */
function resolveCategory(input) {
  const lower = (input || '').toLowerCase().trim();
  return SKILL_TABLES[lower] ? lower : TABLE_ALIASES[lower];
}

module.exports = { SKILL_TABLES, TABLE_ALIASES, resolveCategory };

