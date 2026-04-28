# WhatsRobbl

WhatsApp bot to roll skills and post match rolls for Blood Bowl teams.

## Features

- **Skill rolling** – Roll 2d6 on any Blood Bowl Season 3 skill table and get the mapped skill result.
- **Five skill categories** – General, Agility, Passing, Strength, and Mutation.
- **Short aliases** – Use single-letter abbreviations (`g`, `a`, `p`, `s`, `m`) or short forms like `gen`, `str`, etc.
- **`!` prefix support** – Commands work with or without a leading `!`.
- **Persistent session** – Uses `LocalAuth` so you only need to scan the QR code once.

## Requirements

- Node.js ≥ 18
- A WhatsApp account to link via QR code

## Installation

```bash
npm install
```

## Usage

```bash
npm start
```

Scan the QR code that appears in the terminal with your WhatsApp app  
(**Linked Devices → Link a Device**).

Once connected, send any of the following commands **in any chat**:

| Command | Description |
|---|---|
| `roll skill general` | Roll 2d6 on the General skills table |
| `roll skill agility` | Roll 2d6 on the Agility skills table |
| `roll skill passing` | Roll 2d6 on the Passing skills table |
| `roll skill strength` | Roll 2d6 on the Strength skills table |
| `roll skill mutation` | Roll 2d6 on the Mutation skills table |
| `roll skill g` | Single-letter abbreviation (works for all categories) |
| `help` / `!help` | List all commands |

### Example output

```
🏈 *Blood Bowl – General Skills*
🎲 Roll: [4] + [3] = *7*
✅ Result: *Kick*
```

## Blood Bowl Season 3 Skill Tables (2d6)

| Roll | General | Agility | Passing | Strength | Mutation |
|------|---------|---------|---------|----------|----------|
| 2 | Block | Catch | Accurate | Arm Bar | Big Hand |
| 3 | Dauntless | Dodge | Cannoneer | Brawler | Claws |
| 4 | Dirty Player (+1) | Diving Catch | Cloud Burster | Break Tackle | Disturbing Presence |
| 5 | Fend | Leap | Dump-Off | Grab | Extra Arms |
| 6 | Frenzy | Side Step | Fumblerooskie | Guard | Foul Appearance |
| 7 | Kick | Sneaky Git | Hail Mary Pass | Juggernaut | Horns |
| 8 | Pro | Sprint | Leader | Mighty Blow (+1) | Iron Hard Skin |
| 9 | Sure Hands | Sure Feet | Nerves of Steel | Multiple Block | Monstrous Mouth |
| 10 | Tackle | Jump Up | Pass | Pile Driver | Prehensile Tail |
| 11 | Strip Ball | Defensive | Running Pass | Stand Firm | Tentacles |
| 12 | Wrestle | Diving Tackle | Safe Pair of Hands | Thick Skull | Two Heads |

## Running tests

```bash
npm test
```
