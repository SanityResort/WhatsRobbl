# WhatsRobbl

WhatsApp bot to roll skills and post match rolls for Blood Bowl teams.

## Features

- **2-step skill rolling** – Roll Die 1 to select a skill pair, then Die 2 to pick the skill, following the exact BB Season 3 random advancement mechanic.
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
🎲 Step 1: Die 1 = [4] → Pro · Shadowing
🎲 Step 2: Die 2 = [5] (4–6) → *Shadowing*
```

## Blood Bowl Season 3 Skill Tables (2-step D6)

Each category contains 12 skills arranged in 6 pairs.  
Roll **Die 1** (D6, 1–6) to pick the pair, then **Die 2** (D6, 1–3 or 4–6) to pick the skill.

| Die 1 | General | Agility | Passing | Strength | Mutation |
|-------|---------|---------|---------|----------|----------|
| 1 | Block · Dauntless | Catch · Dodge | Accurate · Cannoneer | Arm Bar · Brawler | Big Hand · Claws |
| 2 | Dirty Player (+1) · Fend | Diving Catch · Diving Tackle | Cloud Burster · Dump-Off | Break Tackle · Grab | Disturbing Presence · Extra Arms |
| 3 | Frenzy · Kick | Leap · Safe Pair of Hands | Fumblerooskie · Hail Mary Pass | Guard · Juggernaut | Foul Appearance · Horns |
| 4 | Pro · Shadowing | Side Step · Sneaky Git | Leader · Nerves of Steel | Mighty Blow (+1) · Multiple Block | Iron Hard Skin · Monstrous Mouth |
| 5 | Strip Ball · Sure Hands | Sprint · Sure Feet | On the Ball · Pass | Pile Driver · Stand Firm | Prehensile Tail · Tentacles |
| 6 | Tackle · Wrestle | Jump Up · Defensive | Running Pass · Safe Pass | Strong Arm · Thick Skull | Two Heads · Very Long Legs |

Within each cell: **Die 2 1–3** = left skill, **Die 2 4–6** = right skill.  
Source: Blood Bowl Second Season Edition rulebook, p. 74.

## Running tests

```bash
npm test
```
