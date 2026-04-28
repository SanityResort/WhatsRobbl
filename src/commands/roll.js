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
 * Roll 2d6 and return both individual results and their sum.
 *
 * @param {Function} [dieRoller] - Optional custom die function (defaults to rollD6).
 * @returns {{ die1: number, die2: number, total: number }}
 */
function roll2d6(dieRoller = rollD6) {
  const die1 = dieRoller();
  const die2 = dieRoller();
  return { die1, die2, total: die1 + die2 };
}

/**
 * Look up the skill for a category and a 2d6 total.
 *
 * @param {string} category - Canonical category key (e.g. "general").
 * @param {number} total    - Sum of the two dice (2–12).
 * @returns {string|null}   - Skill name, or null if not found.
 */
function lookupSkill(category, total) {
  const table = SKILL_TABLES[category];
  if (!table) return null;
  return table.skills[total] || null;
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

  const { die1, die2, total } = roll2d6(dieRoller);
  const skill = lookupSkill(category, total);
  const tableName = SKILL_TABLES[category].name;

  return {
    success: true,
    message:
      `🏈 *Blood Bowl – ${tableName} Skills*\n` +
      `🎲 Roll: [${die1}] + [${die2}] = *${total}*\n` +
      `✅ Result: *${skill}*`,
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
    `  roll skill <category>  – Roll 2d6 on a skill table\n\n` +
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
