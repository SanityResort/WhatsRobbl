const { SKILL_TABLES, resolveCategory } = require('../data/skills');

/**
 * Roll a single six-sided die (1–6).
 * Extracted as a separate function so it can be overridden in tests.
 *
 * @returns {number}
 */
function rollD6() {
  return Math.floor(Math.random() * 6) + 1;
}

/**
 * Roll two independent D6 dice and return each result.
 *
 * The Blood Bowl Season 3 random skill mechanic uses two separate dice:
 *   Die 1 (1–3 = upper group, 4–6 = lower group) selects the half of the table.
 *   Die 2 (1–6) selects one of the 6 skills in that group.
 *
 * @param {Function} [dieRoller] - Optional custom die function (defaults to rollD6).
 * @returns {{ die1: number, die2: number }}
 */
function roll2d6(dieRoller = rollD6) {
  const die1 = dieRoller();
  const die2 = dieRoller();
  return { die1, die2 };
}

/**
 * Look up the skill for a category using the two-step D6 mechanic.
 *
 * Die 1 (1–3 → upper group, 4–6 → lower group) selects the skill group.
 * Die 2 (1–6) selects the specific skill within the group.
 *
 * @param {string} category - Canonical category key (e.g. "general").
 * @param {number} die1     - First die result (1–6).
 * @param {number} die2     - Second die result (1–6).
 * @returns {string|null}   - Skill name, or null if not found.
 */
function lookupSkill(category, die1, die2) {
  const table = SKILL_TABLES[category];
  if (!table) return null;
  if (die1 < 1 || die1 > 6 || die2 < 1 || die2 > 6) return null;
  const group = table.groups[die1 <= 3 ? 0 : 1];
  return group[die2 - 1] || null;
}

/**
 * Handle a "roll skill <category>" command.
 *
 * @param {string}   categoryInput - Raw category string from the user.
 * @param {Function} [dieRoller]   - Optional die roller for testing.
 * @returns {{ success: boolean, message: string }}
 */
function handleRollSkill(categoryInput, dieRoller = rollD6) {
  const category = resolveCategory(categoryInput);

  if (!category) {
    const available = Object.keys(SKILL_TABLES).join(', ');
    return {
      success: false,
      message:
        `Unknown skill category: *${categoryInput}*\n` +
        `Available categories: ${available}\n` +
        `Abbreviations: g, a, p, s, m`,
    };
  }

  const { die1, die2 } = roll2d6(dieRoller);
  const skill = lookupSkill(category, die1, die2);
  const tableName = SKILL_TABLES[category].name;
  const groupLabel = die1 <= 3 ? 'upper (1–3)' : 'lower (4–6)';

  return {
    success: true,
    message:
      `🏈 *Blood Bowl – ${tableName} Skills*\n` +
      `🎲 Step 1: Die 1 = [${die1}] → ${groupLabel} group\n` +
      `🎲 Step 2: Die 2 = [${die2}] → *${skill}*`,
  };
}

/**
 * Return a help message listing available commands.
 *
 * @returns {string}
 */
function buildHelpMessage() {
  const categories = Object.entries(SKILL_TABLES)
    .map(([key, t]) => `  • *${key}* (${t.abbreviation}) – ${t.name} Skills`)
    .join('\n');

  return (
    `*WhatsRobbl – Blood Bowl Skill Roller*\n\n` +
    `*Commands:*\n` +
    `  roll skill <category>  – 2-step D6 roll on a skill table\n\n` +
    `*How it works:*\n` +
    `  Die 1 (1–3 = upper group, 4–6 = lower group); Die 2 (1–6) picks the skill.\n\n` +
    `*Categories:*\n` +
    `${categories}\n\n` +
    `*Examples:*\n` +
    `  roll skill general\n` +
    `  roll skill strength\n` +
    `  roll skill m`
  );
}

/**
 * Parse and dispatch an incoming message text.
 * Returns a reply string, or null if the message is not a recognised command.
 *
 * @param {string}   text      - Raw message text.
 * @param {Function} [dieRoller]
 * @returns {string|null}
 */
function handleMessage(text, dieRoller = rollD6) {
  const normalised = (text || '').trim().toLowerCase();

  if (normalised === 'help' || normalised === '!help') {
    return buildHelpMessage();
  }

  // Match: [!]roll skill <category>
  const match = normalised.match(/^!?roll\s+skill\s+(\S+)$/);
  if (match) {
    const { message } = handleRollSkill(match[1], dieRoller);
    return message;
  }

  return null;
}

module.exports = {
  rollD6,
  roll2d6,
  lookupSkill,
  handleRollSkill,
  buildHelpMessage,
  handleMessage,
};


