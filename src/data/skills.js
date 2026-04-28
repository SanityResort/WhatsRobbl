/**
 * Blood Bowl Season 3 (BB2020) Skill Tables
 *
 * Each table maps the sum of a 2d6 roll (2–12) to a skill name.
 * The bell-curve probability of 2d6 means central rolls (6–8) are
 * most common, which is intentional in the Blood Bowl design.
 */

const SKILL_TABLES = {
  general: {
    name: 'General',
    abbreviation: 'G',
    skills: {
      2: 'Block',
      3: 'Dauntless',
      4: 'Dirty Player (+1)',
      5: 'Fend',
      6: 'Frenzy',
      7: 'Kick',
      8: 'Pro',
      9: 'Sure Hands',
      10: 'Tackle',
      11: 'Strip Ball',
      12: 'Wrestle',
    },
  },
  agility: {
    name: 'Agility',
    abbreviation: 'A',
    skills: {
      2: 'Catch',
      3: 'Dodge',
      4: 'Diving Catch',
      5: 'Leap',
      6: 'Side Step',
      7: 'Sneaky Git',
      8: 'Sprint',
      9: 'Sure Feet',
      10: 'Jump Up',
      11: 'Defensive',
      12: 'Diving Tackle',
    },
  },
  passing: {
    name: 'Passing',
    abbreviation: 'P',
    skills: {
      2: 'Accurate',
      3: 'Cannoneer',
      4: 'Cloud Burster',
      5: 'Dump-Off',
      6: 'Fumblerooskie',
      7: 'Hail Mary Pass',
      8: 'Leader',
      9: 'Nerves of Steel',
      10: 'Pass',
      11: 'Running Pass',
      12: 'Safe Pair of Hands',
    },
  },
  strength: {
    name: 'Strength',
    abbreviation: 'S',
    skills: {
      2: 'Arm Bar',
      3: 'Brawler',
      4: 'Break Tackle',
      5: 'Grab',
      6: 'Guard',
      7: 'Juggernaut',
      8: 'Mighty Blow (+1)',
      9: 'Multiple Block',
      10: 'Pile Driver',
      11: 'Stand Firm',
      12: 'Thick Skull',
    },
  },
  mutation: {
    name: 'Mutation',
    abbreviation: 'M',
    skills: {
      2: 'Big Hand',
      3: 'Claws',
      4: 'Disturbing Presence',
      5: 'Extra Arms',
      6: 'Foul Appearance',
      7: 'Horns',
      8: 'Iron Hard Skin',
      9: 'Monstrous Mouth',
      10: 'Prehensile Tail',
      11: 'Tentacles',
      12: 'Two Heads',
    },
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
