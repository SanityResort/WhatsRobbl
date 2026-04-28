# WhatsRobbl

WhatsApp bot to roll skills and post match rolls for Blood Bowl teams.

## Features

- **2-step skill rolling** – Die 1 (1–3 = upper group, 4–6 = lower group) selects the skill half; Die 2 (1–6) picks one of the 6 skills in that group, following the exact BB Season 3 random advancement mechanic.
- **Five skill categories** – General, Agility, Passing, Strength, and Mutation (12 skills each, equal 1/12 probability per skill).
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
🎲 Step 1: Die 1 = [2] → upper (1–3) group
🎲 Step 2: Die 2 = [3] → *Dirty Player (+1)*
```

## Blood Bowl Season 3 Skill Tables (2-step D6)

Each category contains 12 skills split into two groups of 6.  
**Die 1** (1–3 = upper group, 4–6 = lower group) selects the half; **Die 2** (1–6) picks the skill.

| Die 2 | General (upper 1–3) | Agility (upper 1–3) | Passing (upper 1–3) | Strength (upper 1–3) | Mutation (upper 1–3) |
|-------|---------------------|---------------------|---------------------|----------------------|----------------------|
| 1 | Block | Catch | Accurate | Arm Bar | Big Hand |
| 2 | Dauntless | Dodge | Cannoneer | Brawler | Claws |
| 3 | Dirty Player (+1) | Diving Catch | Cloud Burster | Break Tackle | Disturbing Presence |
| 4 | Fend | Diving Tackle | Dump-Off | Grab | Extra Arms |
| 5 | Frenzy | Leap | Fumblerooskie | Guard | Foul Appearance |
| 6 | Kick | Safe Pair of Hands | Hail Mary Pass | Juggernaut | Horns |

| Die 2 | General (lower 4–6) | Agility (lower 4–6) | Passing (lower 4–6) | Strength (lower 4–6) | Mutation (lower 4–6) |
|-------|---------------------|---------------------|---------------------|----------------------|----------------------|
| 1 | Pro | Side Step | Leader | Mighty Blow (+1) | Iron Hard Skin |
| 2 | Shadowing | Sneaky Git | Nerves of Steel | Multiple Block | Monstrous Mouth |
| 3 | Strip Ball | Sprint | On the Ball | Pile Driver | Prehensile Tail |
| 4 | Sure Hands | Sure Feet | Pass | Stand Firm | Tentacles |
| 5 | Tackle | Jump Up | Running Pass | Strong Arm | Two Heads |
| 6 | Wrestle | Defensive | Safe Pass | Thick Skull | Very Long Legs |

Source: Blood Bowl Second Season Edition rulebook, p. 74.

## Running tests

```bash
npm test
```
