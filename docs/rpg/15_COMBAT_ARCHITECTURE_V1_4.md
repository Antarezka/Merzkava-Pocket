# Merzkava Combat System Architecture — v1.4

**Version:** v1.4  
**Status:** Integrated combat specification  
**Design reference:** Structural patterns observed in the Japanese Elemental 2D MMORPG community wiki  
**Scope:** Character attributes, derived combat values, modifiers, Potential, Path interactions, damage and defense formulas, resources, status effects, equipment integration, and skill execution.

---

## 0. Design Contract

This document turns the v0 outline into a complete combat architecture and defines Merzkava-specific Critical Chain and Deadly Damage rules. It adopts the useful structural patterns found in the reference community documentation—attribute scaling, separate Physical and Mantra/Magic channels, multi-hit skill coefficients, attack/defense modifiers, path/attribute interactions, sustain, buff/debuff effects, and equipment options—but defines Merzkava's own rules and formulas.

### 0.1 Merzkava terminology

- **Physical** and **Mantra** are the two normal damage channels.
- **Canglong Tianming Dao–Guixu Cangming Dao** are the six Path identities. They replace elemental labels and elemental naming. No real-world element names are used.
- Each Path has a fixed matchup position in the six-Path cycle defined in Section 5.
- **Path naming source of truth:** use the exact six Path names already defined in the Meridian Web. Do not invent, translate, or replace those names with elemental labels.
- **Meridian Web v6 canonical order:** Canglong Tianming Dao, Canglang Tianyan Dao, Beiming Xuanji Dao, Wanling Huayuan Dao, Taixu Yunheng Dao, Guixu Cangming Dao. Names and order are taken from `review-apk/web/src/game/data/meridian.js` on branch `rpg/wip-v15` in Merzkava-Pocket.
- The six Path names below are canonical display names. Internal implementations may retain stable Path IDs, provided the ID-to-name mapping follows the canonical order above.
- **True Damage** is a damage type that bypasses Physical DEF and Mantra DEF.
- **True Defense** is the final effective defense value after defensive modifiers, defense reduction, and Piercing.
- **Critical Chain** is a logarithmic amplification of the critical bonus portion, derived from Effective Critical Rate above 100%. It does not create extra hits.
- **Critical Overflow Allocation** temporarily converts Critical Rate above the level-based Capacity into an equal distribution across all seven Primary Attributes; this allocation is automatically revoked as Capacity grows.
- **Deadly Damage** is a rare target-Max-HP-based bonus packet triggered by an eligible successful Critical.
- All percentages in formulas are percentage points. Divide by 100 when converting a percentage into a multiplier.

### 0.2 Formula conventions

- `clamp(x, min, max)` limits `x` to the stated range.
- `floor(x)` rounds down; `ceil(x)` rounds up.
- `log2(x)` is the base-2 logarithm.
- `Random(a, b)` returns one uniformly distributed value from the inclusive range `[a, b]`.
- `L` means character level.
- `Pre-Overflow Primary Attribute` means the attribute value after permanent growth, equipment bonuses, and currently active attribute buffs, but before Critical Overflow Allocation.
- `Effective Primary Attribute` means `Pre-Overflow Primary Attribute + Critical Overflow Allocation per attribute`. Unless a formula explicitly says `Pre-Overflow`, unqualified attribute symbols (`STR`, `NEI`, `AGI`, `DEX`, `VIT`, `END`, and `LCK`) refer to Effective Primary Attributes.
- Critical Overflow Allocation is excluded from Raw Critical Rate inputs and cannot recursively generate more Critical Overflow Allocation.
- Combat values are recalculated when level, equipment, permanent attributes, or active modifiers change.
- Damage is calculated per hit, not only once for the whole skill.
- Unless a section explicitly says otherwise, a percentage modifier of `0%` has no effect and a multiplier of `1.0` is neutral.

---

# 1. Stat Architecture

## 1.1 Base Attributes

Merzkava uses seven Base Attributes.

| Attribute | Primary function | Secondary function |
|---|---|---|
| STR | Physical ATK | Physical DEF |
| NEI | Mantra ATK and Mantra DEF | Internal-force combat scaling |
| AGI | Evasion and action speed | Movement speed |
| DEX | Accuracy and precision | Physical ATK and cast control |
| VIT | Maximum HP and Physical DEF | HP regeneration and healing power |
| END | Qi capacity and endurance | Qi regeneration and cooldown control |
| LCK | Critical and status-effect performance | Evasion and status resistance |

### STR — Strength

- Physical ATK contribution: `STR × 1.20`
- Physical DEF contribution: `STR × 0.25`

### NEI — Nei (Internal Force)

- Mantra ATK contribution: `NEI × 1.20`
- Mantra DEF contribution: `NEI × 1.00`

NEI is the Primary Attribute governing the character's internal-force capability. It scales the Mantra combat channel; it is not the Qi resource itself.

### AGI — Agility

- Evasion Rating contribution: `AGI × 0.80`
- Skill Delay Reduction contribution: `AGI × 0.01%`
- Movement Speed contribution: `AGI × 0.02%`

### DEX — Dexterity

- Physical ATK contribution: `DEX × 0.35`
- Accuracy Rating contribution: `DEX × 1.00`
- Cast Time Reduction contribution: `DEX × 0.01%`
- Critical Rate contribution: `Pre-Overflow DEX × 0.005 percentage points`

### VIT — Vitality

- Physical DEF contribution: `VIT × 1.00`
- Maximum HP contribution: `VIT × 18`
- HP regeneration contribution: `VIT × 0.02 HP/second`
- Healing Power contribution: `VIT × 0.05 percentage points`

### END — Endurance

- Maximum Qi contribution: `END × 12`
- Qi regeneration contribution: `END × 0.02 Qi/second`
- Cooldown Reduction contribution: `END × 0.01%`
- Healing Power contribution: `END × 0.05 percentage points`

### LCK — Luck

- Critical Rate contribution: `Pre-Overflow LCK × 0.025 percentage points`
- Accuracy Rating contribution: `LCK × 0.25`
- Evasion Rating contribution: `LCK × 0.25`
- Status Accuracy contribution: `LCK × 0.65`
- Status Resistance contribution: `LCK × 0.35`

## 1.2 Derived Combat Values

Derived Combat Values are calculated from Base Attributes, level, and equipment.

### Physical ATK

`Physical ATK = Physical Weapon Power + (1.20 × STR) + (0.35 × DEX) + (0.35 × L)`

### Mantra ATK

`Mantra ATK = Mantra Focus Power + (1.20 × NEI) + (0.35 × L)`

### Physical DEF

`Physical DEF = Physical Armor Value + (1.00 × VIT) + (0.25 × STR) + (0.15 × L)`

### Mantra DEF

`Mantra DEF = Mantra Ward Value + (1.00 × NEI) + (0.15 × L)`

`Physical Weapon Power`, `Mantra Focus Power`, `Physical Armor Value`, and `Mantra Ward Value` are the sums of the relevant base contributions from equipped items before percentage modifiers.

### Derived-value rules

1. Physical damage uses Physical ATK and is mitigated by Physical DEF.
2. Mantra damage uses Mantra ATK and is mitigated by Mantra DEF.
3. A skill may contain both Physical and Mantra components. Each component is calculated separately.
4. Physical DEF never replaces Mantra DEF, and Mantra DEF never replaces Physical DEF.
5. Level contributes to both offensive and defensive progression, but equipment and attributes remain meaningful build choices.

---

# 2. Resource Architecture

Resources are combat values, not merely modifiers.

## 2.1 Health

- `Current HP` is the character's current health.
- `Maximum HP` is the character's health ceiling.
- HP cannot exceed Maximum HP or fall below zero.

`Maximum HP = 100 + (18 × VIT) + (6 × END) + (2 × L) + Flat HP Bonus`

## 2.2 Qi

- `Current Qi` is the character's current usable Qi.
- `Maximum Qi` is the character's Qi ceiling.
- Qi cannot exceed Maximum Qi or fall below zero.

`Maximum Qi = 100 + (12 × END) + (4 × DEX) + L + Flat Qi Bonus`

## 2.3 Natural regeneration

Natural regeneration is processed once per second.

`Base HP Regen = 0.5 + (0.02 × VIT) + (0.01 × END)`

`Base Qi Regen = 1.0 + (0.02 × END) + (0.01 × DEX)`

`Final HP Regen = (Base HP Regen × Regen Multiplier) + Flat HP Regen`

`Final Qi Regen = (Base Qi Regen × Regen Multiplier) + Flat Qi Regen`

`Regen Multiplier = 1 + (Regen Potential ÷ 100)`

- Regen Potential is a bonus percentage and is capped at `200%`.
- HP and Qi regeneration operate at the same rate in and out of combat.
- Healing skills, consumables, and direct restoration effects are not natural regeneration and use their own formulas.

## 2.4 Resource spending

`Final Qi Cost = ceil(Base Qi Cost × (1 - Qi Efficiency ÷ 100))`

- Qi Efficiency is capped at `50%`.
- A skill with a base cost of zero remains free.
- A skill with a positive base cost always costs at least `1 Qi`.
- A skill cannot execute if the character lacks the final Qi cost.

---

# 3. Modifier System

Modifiers are divided into independent groups so their stacking behavior remains predictable.

## 3.1 Combat Timing

| Modifier | Full name | Attribute contribution | Maximum reduction |
|---|---|---:|---:|
| CTR | Cast Time Reduction | `DEX × 0.01%` | 50% |
| SDR | Skill Delay Reduction | `AGI × 0.01%` | 40% |
| CDR | Cooldown Reduction | `END × 0.01%` | 40% |

Equipment and active effects are added to the attribute contribution before the cap is applied.

### Timing formulas

`Final Cast Time = Base Cast Time × (1 - CTR ÷ 100)`

`Final Skill Delay = Base Skill Delay × (1 - SDR ÷ 100)`

`Final Cooldown = Base Cooldown × (1 - CDR ÷ 100)`

Minimums for positive base times:

- Cast Time: `0.10 seconds`
- Skill Delay: `0.10 seconds`
- Cooldown: `0.50 seconds`

A zero base time remains zero. CTR does not change projectile travel time, hit interval, damage-over-time tick interval, or buff duration. SDR affects the action recovery delay after a skill or basic attack. CDR affects reuse time only.

## 3.2 Offensive Modifiers

### Critical Rate and Level Capacity

Critical Rate may exceed `100%`. The level-based Capacity is the maximum Critical Rate that can be used for Critical Chance and Critical Chain. Any Raw Critical Rate above Capacity is not discarded: it is temporarily converted into an equal distribution across all seven Primary Attributes. This conversion is reversible and recalculated whenever level or any Critical Rate source changes.

`Raw Critical Rate = max(0, 5 + (0.025 × Pre-Overflow LCK) + (0.005 × Pre-Overflow DEX) + Bonus Critical Rate)`

`Critical Rate Capacity(L) = 100 + (0.03 × L²)`

`Overflow Critical Rate = max(0, Raw Critical Rate - Critical Rate Capacity(L))`

`Overflow Stat Budget = Overflow Critical Rate × 1.0`

`Critical Overflow Allocation per Primary Attribute = Overflow Stat Budget ÷ 7`

`Effective Primary Attribute_i = Pre-Overflow Primary Attribute_i + Critical Overflow Allocation per Primary Attribute`

`Effective Critical Rate = Raw Critical Rate - Overflow Critical Rate = min(Raw Critical Rate, Critical Rate Capacity(L))`

All Critical Rate values are percentage points. The `1.0` conversion coefficient means each `1` percentage point of overflow becomes `1` total temporary Primary Attribute point, split equally across STR, NEI, AGI, DEX, VIT, END, and LCK. It is a Merzkava design parameter, not a value sourced from Elemental 2D MMORPG. Fractional attribute allocations are retained internally; do not round each allocation before calculating derived combat values.

`Pre-Overflow LCK` and `Pre-Overflow DEX` include permanent growth, equipment bonuses, and currently active attribute buffs. They exclude Critical Overflow Allocation. The allocation is excluded from Raw Critical Rate specifically to prevent a circular calculation in which bonus LCK/DEX creates more Critical Rate, which creates more allocation, indefinitely.

The temporary allocation is added to all seven Primary Attributes when calculating their ordinary derived combat values. It is not permanent character growth, cannot be manually spent, cannot be saved into a build, and cannot itself generate additional Critical Rate. It must not be copied into permanent attribute records or used as a source for future level-up stat growth.

#### Reversible allocation when level increases

Recalculate Capacity, Overflow Critical Rate, Effective Critical Rate, and the seven attribute allocations after each level increase and whenever a Critical Rate source changes. When level increases while Raw Critical Rate remains unchanged, the increased Capacity reduces the overflow. The same amount is revoked from the temporary Primary Attribute pool and restored as usable Critical Rate.

`Old Overflow = max(0, Raw Critical Rate - Old Capacity)`

`New Overflow = max(0, Raw Critical Rate - New Capacity)`

`Critical Rate Restored = Old Overflow - New Overflow`

`Temporary Attribute Points Revoked = Critical Rate Restored × 1.0`

`Revoked per Primary Attribute = Temporary Attribute Points Revoked ÷ 7`

This is a live recalculation, not a permanent transaction or a stored balance. If equipment, buffs, or other sources change, calculate the new Raw Critical Rate and allocation from the current state. The system must never retain both the revoked attribute allocation and the restored Critical Rate.

| Character Level | Critical Rate Capacity |
|---:|---:|
| 1 | `100.03%` |
| 100 | `400%` |
| 300 | `2,800%` |
| 666 | `13,406.68%` |

The character must obtain Critical Rate from attributes, equipment, affixes, skills, or other explicitly defined bonuses to approach Capacity. A higher Capacity is not free Critical Rate; it only allows more of the character's existing Raw Critical Rate to remain usable instead of being converted into temporary Primary Attribute allocation.

### Critical Chain

Critical Rate below `100%` is the chance for a normal Critical result. At or above `100%`, a Critical is guaranteed and the excess Rate strengthens the Critical Chain.

`Critical Chance = min(Effective Critical Rate, 100)%`

For a successful Critical result:

`Critical Chain Power = 1` when `Effective Critical Rate < 100`

`Critical Chain Power = 1 + log2(Effective Critical Rate ÷ 100)` when `Effective Critical Rate ≥ 100`

This creates a logarithmic chain progression: every doubling of Effective Critical Rate adds `1.0` Critical Chain Power. The Chain Power may be fractional; no separate Double or Triple Critical options, tiers, or extra hit events are used.

### Critical Damage and Final Critical Multiplier

`Critical Damage = clamp(100 + Bonus Critical Damage, 100, 200)%`

`Base Critical Multiplier = 1.5 × (Critical Damage ÷ 100)`

`Critical Bonus Portion = Base Critical Multiplier - 1`

`Final Critical Multiplier = 1 + (Critical Bonus Portion × Critical Chain Power)`

- At `100%` Critical Damage and `100%` Critical Rate, the result is `1.5×`.
- At `200%` Critical Damage and `100%` Critical Rate, the result is `3.0×`.
- At `200%` Critical Damage, Critical Rate values of `200%`, `400%`, `800%`, and `1,600%` produce `5.0×`, `7.0×`, `9.0×`, and `11.0×` respectively.
- At Level `666`, using the full Critical Rate Capacity and `200%` Critical Damage, the multiplier is approximately `17.13×` before defense and other downstream modifiers.
- Critical Chain amplifies only the bonus portion above normal damage. It does not multiply the entire hit by the Chain Power, create additional hits, or change the skill's Hit Count.
- Critical Damage remains capped at `200%`; progression beyond ordinary Critical is provided by Critical Rate Capacity and Critical Chain, not by an unlimited Critical Damage stat.

### Deadly Damage

Deadly Damage is a rare bonus proc that can occur only after an eligible direct hit has successfully critically hit. It is deliberately much rarer than the guaranteed Critical result at maximum Critical Chain.

`Deadly Trigger Chance = 0.05% per eligible successful Critical hit`

`Deadly Damage Rate = Random(3%, 5%) × Target Rank Factor`

`Raw Deadly Damage = Target Maximum HP × Deadly Damage Rate`

| Target Rank | Target Rank Factor | Raw Deadly Damage Range |
|---|---:|---:|
| Standard mob | `1.00` | `3.0–5.0%` of Max HP |
| Elite mob | `0.50` | `1.5–2.5%` of Max HP |
| Boss | `0.20` | `0.6–1.0%` of Max HP |
| Raid / World Boss | `0.10` | `0.3–0.5%` of Max HP |

Deadly Damage is calculated from the target's Max HP, not the attacker's level, ATK, skill coefficient, Critical Damage, Critical Chain Power, Path, Potential, defense, or ordinary damage modifiers. Therefore, the raw percentage range remains consistent against targets with different levels; target rank is the only listed scaling factor.

Deadly Damage is an additional damage packet, not a replacement for the normal hit. It bypasses ordinary Physical/Mantra DEF and ordinary damage modifiers, but it is still absorbed by shields. Actual HP loss cannot exceed the target's remaining HP. The Deadly packet does not receive normal damage variance, cannot critically hit again, cannot trigger another Deadly roll, and does not generate Lifesteal or on-hit status/proc effects.

Deadly Damage is available only on direct player-controlled damage components with both `Can Critical = true` and `Can Deadly = true`. It does not trigger from damage-over-time, reflected damage, environmental damage, or PvP hits against player characters. A target may explicitly be marked `Deadly Immune`; immune targets take no Deadly packet.

### Piercing

`Piercing = clamp(Base Piercing + Equipment Piercing + Active Piercing, 0, 60)%`

Piercing reduces the target's relevant defense before the damage mitigation formula is applied. It does not bypass Path Resistance, shields, or damage-taken modifiers.

## 3.3 Resource Modifiers

- **Qi Efficiency:** reduces Qi cost, capped at `50%`.
- **Regen Potential:** increases natural HP and Qi regeneration, capped at `200%`.

## 3.4 Potential Modifier

Potential has three related values:

- Potential (%)
- Damage Potential (%)
- Defense Potential (%)

All three default to `100%`.

`Potential = clamp(100 + Potential Bonus, 50, 150)%`

`Damage Potential = clamp(100 + Damage Potential Bonus, 50, 150)%`

`Defense Potential = clamp(100 + Defense Potential Bonus, 50, 150)%`

`Damage Potential Multiplier = (Potential ÷ 100) × (Damage Potential ÷ 100)`

`Defense Potential Multiplier = (Potential ÷ 100) × (Defense Potential ÷ 100)`

- Damage Potential Multiplier applies to Physical, Mantra, and True Damage.
- Defense Potential Multiplier applies to Physical DEF and Mantra DEF before Piercing.
- Potential does not directly modify HP, Qi, accuracy, evasion, status chance, or cooldown.
- At the default values, both multipliers equal `1.0`.

---

# 4. Accuracy, Evasion, and Critical Resolution

## 4.1 Accuracy Rating

`Accuracy Rating = (1.00 × DEX) + (0.25 × LCK) + (1.00 × L) + Flat Accuracy`

## 4.2 Evasion Rating

`Evasion Rating = (0.80 × AGI) + (0.25 × LCK) + (0.20 × L) + Flat Evasion`

## 4.3 Hit Chance

`Hit Chance = clamp(95 + 50 × ((Accuracy Rating - Evasion Rating) ÷ (Accuracy Rating + Evasion Rating + 1000)), 70, 100)%`

- A successful hit proceeds to damage calculation.
- A missed hit deals no damage and applies no on-hit status effect.
- Every hit in a multi-hit skill performs an independent hit check.
- Guaranteed-hit skills bypass the accuracy check but do not bypass defense, Path interactions, shields, or damage modifiers.

---

# 5. Path System

The six Paths replace the traditional elemental identity system. They use the canonical Meridian Web v6 names and order listed below.

## 5.1 Path identities

- Canglong Tianming Dao
- Canglang Tianyan Dao
- Beiming Xuanji Dao
- Wanling Huayuan Dao
- Taixu Yunheng Dao
- Guixu Cangming Dao

A skill that uses a Path must carry exactly one Path ID. A Pathless skill has no Path interaction and is unaffected by Path Power and Path Resistance.

Every combat entity also has one **Defense Path ID**, corresponding to one of the six named Paths or Pathless. For a player, this is supplied by the active Equipment Path configuration in the V19 structure; for an NPC or monster, it is stored in that entity's combat profile. The Defense Path ID is used only to resolve the six-Path matchup. It does not replace the entity's per-Path Resistance values.

## 5.2 Six-Path counter cycle

The advantage cycle is:

`Canglong Tianming Dao > Canglang Tianyan Dao > Beiming Xuanji Dao > Wanling Huayuan Dao > Taixu Yunheng Dao > Guixu Cangming Dao > Canglong Tianming Dao`

The fixed matchup modifier is:

| Attacking Path | Advantage against | Disadvantage against | Neutral against |
|---|---|---|---|
| Canglong Tianming Dao | Canglang Tianyan Dao | Guixu Cangming Dao | Beiming Xuanji Dao, Wanling Huayuan Dao, Taixu Yunheng Dao |
| Canglang Tianyan Dao | Beiming Xuanji Dao | Canglong Tianming Dao | Wanling Huayuan Dao, Taixu Yunheng Dao, Guixu Cangming Dao |
| Beiming Xuanji Dao | Wanling Huayuan Dao | Canglang Tianyan Dao | Canglong Tianming Dao, Taixu Yunheng Dao, Guixu Cangming Dao |
| Wanling Huayuan Dao | Taixu Yunheng Dao | Beiming Xuanji Dao | Canglong Tianming Dao, Canglang Tianyan Dao, Guixu Cangming Dao |
| Taixu Yunheng Dao | Guixu Cangming Dao | Wanling Huayuan Dao | Canglong Tianming Dao, Canglang Tianyan Dao, Beiming Xuanji Dao |
| Guixu Cangming Dao | Canglong Tianming Dao | Taixu Yunheng Dao | Canglang Tianyan Dao, Beiming Xuanji Dao, Wanling Huayuan Dao |

- Advantage: `+20%`
- Disadvantage: `-15%`
- Neutral: `0%`

## 5.3 Path Power and Path Resistance

Each character can receive Path Power and Path Resistance from equipment and effects.

- Path Power is recorded separately for each of the six named Paths.
- Path Resistance is recorded separately for each of the six named Paths.
- Each value is capped at `50%`.
- Path Power increases damage dealt by the matching attacking Path.
- Path Resistance reduces damage received from the matching attacking Path.

`Path Multiplier = clamp(1 + Matchup Modifier + (Attacker Path Power - Defender Path Resistance) ÷ 100, 0.50, 1.50)`

- If the attack is Pathless, `Path Multiplier = 1.0`.
- If the target's Defense Path ID is Pathless, the matchup modifier is neutral. The target may still receive Path Resistance from equipment or effects.
- Path Resistance does not replace Physical DEF or Mantra DEF. Both layers can apply to the same hit.

---

# 6. Combat Calculation

## 6.1 Damage Channels

Normal damage has two channels:

1. **Physical:** uses Physical ATK and is mitigated by Physical DEF.
2. **Mantra:** uses Mantra ATK and is mitigated by Mantra DEF.

A skill may contain one channel or both. Each channel is resolved independently before the results are added.

## 6.2 True Defense

True Defense is the target's effective defense after its defensive modifiers and the attacker's Piercing have been applied.

`Modified Defense = (Base DEF + Flat DEF Bonus) × (1 + Net DEF Modifier ÷ 100) × Defense Potential Multiplier`

`True Defense = max(0, Modified Defense × (1 - Piercing ÷ 100) - Flat Defense Shred)`

- Physical damage uses Physical DEF to calculate Physical True Defense.
- Mantra damage uses Mantra DEF to calculate Mantra True Defense.
- Net DEF Modifier is the sum of applicable DEF percentage buffs and debuffs.
- Net DEF Modifier is clamped to a minimum of `-100%`, so it cannot create negative defense.
- Flat Defense Shred is applied after percentage Piercing.
- Piercing is capped at `60%`.

## 6.3 Defense Mitigation

`Damage Mitigation Multiplier = max(0.25, 1000 ÷ (1000 + True Defense))`

`Damage After Defense = Damage Before Defense × Damage Mitigation Multiplier`

This creates diminishing returns and caps defense-based damage reduction at `75%`. Additional defense remains useful only until the cap is reached; it cannot make a character immune to normal Physical or Mantra damage.

## 6.4 Physical and Mantra Damage

For each hit of a skill component:

`Component Raw Damage = (Final Channel ATK × Hit Coefficient) + Flat Component Damage`

`Damage Before Defense = Component Raw Damage × Outgoing Damage Multiplier × Damage Potential Multiplier × Path Multiplier × Critical Multiplier`

`Final Channel Damage = Damage Before Defense × Damage Mitigation Multiplier × Target Damage-Taken Multiplier`

Where:

`Final Channel ATK = (Derived Channel ATK + Flat ATK Bonus) × (1 + Net Channel ATK Modifier ÷ 100)`

`Outgoing Damage Multiplier = 1 + (Global Damage Bonus + Channel Damage Bonus) ÷ 100`

- The channel is Physical or Mantra.
- `Critical Multiplier = 1.0` when the hit is not critical.
- `Critical Multiplier` uses the Final Critical Multiplier in Section 3.2 when the hit is critical.
- A successful Critical may make one Deadly Damage roll after the normal hit packet is calculated, but only when the component has `Can Deadly = true`.
- Target Damage-Taken Multiplier is `1 + Net Damage-Taken Modifier ÷ 100`, with a minimum of `0.10`.
- Damage cannot become negative.

## 6.5 True Damage

True Damage bypasses Physical DEF and Mantra DEF.

`True Damage Raw = (Selected Source ATK × True Damage Coefficient × Hit Weight) + Flat True Damage`

`Final True Damage = True Damage Raw × Outgoing Damage Multiplier × Damage Potential Multiplier × Path Multiplier × Critical Multiplier × Target Damage-Taken Multiplier`

- A True Damage component can scale from Physical ATK, Mantra ATK, or a fixed value. When Source ATK is `None`, its source-ATK contribution is zero and only Flat True Damage contributes.
- True Damage does not use Piercing because it already bypasses defense.
- True Damage is still affected by Path interactions, critical eligibility, damage-taken modifiers, and shields.
- A True Damage component may trigger Deadly Damage only when it is a direct player-controlled hit and has `Can Critical = true` and `Can Deadly = true`.
- A True Damage component cannot apply an additional defense bypass to an already bypassed value.

## 6.6 Damage variance and rounding

- Each landed hit receives a random damage variance from `0.95×` to `1.05×`.
- Variance is rolled independently per normal damage hit.
- Deadly Damage does not receive this variance; its own `Random(3%, 5%)` target-HP roll defines its range.
- The normal and Deadly packets are each rounded down to the nearest whole number before being combined.
- Every non-zero landed hit deals at least `1` damage after all calculations.
- A missed hit deals `0`.
- Damage is limited by the target's remaining HP when calculating actual HP loss and recovery effects.

## 6.7 Damage calculation order

For every hit, apply these steps in order:

1. Validate target and range.
2. Resolve the hit check, unless the skill is guaranteed-hit.
3. Determine the skill component and its Physical, Mantra, or True Damage source.
4. Calculate Final Channel ATK and the hit's coefficient.
5. Apply flat and percentage outgoing damage modifiers.
6. Apply Damage Potential.
7. Apply the Path matchup, Path Power, and Path Resistance.
8. Resolve the Critical check. If successful, apply the Final Critical Multiplier from Section 3.2.
9. For Physical or Mantra damage, calculate True Defense and apply defense mitigation. True Damage skips this step.
10. Apply target damage-taken modifiers to the normal hit packet.
11. Apply the normal damage variance roll.
12. If the hit was Critical and the component has `Can Deadly = true`, perform one Deadly Trigger roll. On success, calculate the Deadly packet from the target's Max HP and Target Rank Factor.
13. Round the normal and Deadly packets down separately. Enforce the normal-hit minimum damage rule only on the normal hit packet.
14. Combine both packets, absorb the combined damage with shields, and subtract remaining damage from HP. Actual HP loss cannot exceed remaining HP.

---

# 7. Healing, Recovery, and Shields

## 7.1 Healing Power

`Healing Power = 100 + (0.05 × VIT) + (0.05 × END) + Bonus Healing Power`

`Healing Received = 100 + Bonus Healing Received - Healing Received Reduction`

`Final Healing = (Base Healing + (Selected Source ATK × Healing Coefficient)) × (Healing Power ÷ 100) × (Healing Received ÷ 100)`

- Healing Received cannot fall below `25%`.
- Healing cannot exceed Maximum HP.
- Healing effects do not critically hit unless a specific skill explicitly carries the `Can Crit Heal` property.
- The default for Can Crit Heal is `false`.

## 7.2 Lifesteal

`Lifesteal Healing = Actual HP Damage Dealt × Lifesteal Rate`

- Lifesteal is calculated after defense, damage-taken modifiers, shields, and overkill adjustment.
- Damage absorbed entirely by a shield does not produce Lifesteal.
- Lifesteal Rate is capped at `15%`.
- Damage-over-time ticks do not trigger Lifesteal unless the effect explicitly enables it.

## 7.3 Defeat and hit recovery

Equipment and effects may grant:
- HP recovered when defeating a target.
- Qi recovered when defeating a target.
- HP recovered when landing a hit.
- Qi recovered when landing a hit.
- HP or Qi recovered when receiving a hit.

These are flat or percentage values declared by the effect. They trigger once per qualifying event, after damage resolution. Multi-hit skills trigger hit recovery per landed hit, but the total recovery from one skill action is capped at `5% Maximum HP` and `5% Maximum Qi`.

## 7.4 Shields

- A shield is a temporary damage-absorption pool separate from HP.
- Shields absorb damage after defense and damage-taken modifiers.
- True Damage can be absorbed by shields.
- Multiple different shield sources may coexist and absorb damage in order of earliest expiration.
- Reapplying the same shield effect refreshes its duration and keeps the larger of the old or new shield value; it does not add the two values together.
- A shield cannot exceed `50% of the target's Maximum HP` from a single effect.

---

# 8. Status Effects, Buffs, and Debuffs

## 8.1 Status-effect categories

Status effects are divided into the following groups.

### Control

- **Stun:** prevents movement, basic attacks, and skill execution.
- **Bind:** prevents movement but permits attacks and skills that do not require repositioning.
- **Sleep:** prevents actions; the effect ends when the target receives direct damage.
- **Silence:** prevents active skill execution but permits movement and basic attacks.
- **Slow:** reduces movement speed by the listed percentage.

### Offensive and defensive impairment

- **Weaken:** reduces outgoing damage.
- **Expose:** reduces Physical DEF and Mantra DEF.
- **Disrupt:** reduces Qi regeneration and increases Qi costs.
- **Fragile:** increases damage received.

### Damage-over-time

- **Bleed:** periodic Physical damage.
- **Rend:** periodic Physical damage and reduced Physical DEF.
- **Qi Burn:** periodic Mantra damage and reduced Qi regeneration.

Each status effect has a duration, magnitude, source, stacking rule, and immunity rule.

## 8.2 Status Accuracy and Status Resistance

`Status Accuracy = (0.50 × L) + (0.35 × DEX) + (0.65 × LCK) + Flat Status Accuracy`

`Status Resistance = (0.50 × L) + (0.65 × END) + (0.35 × LCK) + Flat Status Resistance`

`Applied Status Chance = clamp(Base Status Chance + 0.02 × (Status Accuracy - Target Status Resistance), 5, 95)%`

- Base Status Chance is defined in the skill or effect.
- The final chance is capped between `5%` and `95%`.
- A skill marked Guaranteed Status bypasses this chance roll, but not immunity or crowd-control diminishing returns.

## 8.3 Status duration

`Status Duration Multiplier = clamp(1 - (Target Status Resistance ÷ 5000), 0.50, 1.00)`

`Final Status Duration = Base Duration × Status Duration Multiplier × Crowd Control Diminishing-Returns Multiplier`

- Duration cannot fall below `50%` of the listed base duration before crowd-control diminishing returns.
- Damage-over-time duration uses the same Status Duration Multiplier.
- Slow, Weaken, Expose, Disrupt, and Fragile use their listed magnitude after the duration multiplier is calculated.

## 8.4 Crowd-control diminishing returns

Diminishing returns apply to Stun, Bind, Sleep, and Silence on the same target.

| Control application within the active diminishing-return window | Duration multiplier |
|---|---:|
| 1st | 100% |
| 2nd | 60% |
| 3rd | 30% |
| 4th and later | Immune |

- The diminishing-return window is `12 seconds`.
- The window resets 12 seconds after the most recent qualifying control effect ends.
- Slow and damage-over-time effects do not count toward this control sequence.
- Boss immunity is defined by the boss's explicit immunity tags, not by an assumed universal rule.

## 8.5 Buff/debuff stacking

1. Reapplying the same effect ID does not stack its magnitude. It refreshes duration and retains the stronger magnitude.
2. Different effect IDs that modify the same stat add together inside the same modifier group.
3. Percentage modifiers are combined additively inside their group, then applied to the relevant base value.
4. Effects marked `Exclusive Group` do not stack with another effect in the same group. Only the strongest magnitude is active.
5. Buff and debuff percentages are combined before the stat is finalized.
6. A modifier cannot reduce a derived stat below zero.
7. Crowd-control effects follow Section 8.4 rather than ordinary buff stacking.

## 8.6 Damage-over-time stacking

- The same Damage-over-Time effect ID can stack up to `5` times if its skill is marked Stackable.
- Each stack deals its own listed tick damage.
- Reapplying a stackable effect refreshes the duration of all stacks from that same source.
- A non-stackable Damage-over-Time effect refreshes duration and retains the stronger tick value.
- Default tick interval is `1.0 second`.
- Each tick uses the normal damage pipeline and its assigned damage channel.
- Damage-over-time cannot critically hit or trigger Lifesteal by default.

---

# 9. Equipment Integration

Equipment is a source of base combat values, attribute bonuses, percentage modifiers, Path effects, and unique effects.

## 9.1 Equipment contribution types

Each equipment item may grant:

- Base Attribute bonuses.
- Physical Weapon Power.
- Mantra Focus Power.
- Physical Armor Value.
- Mantra Ward Value.
- Flat HP or Qi.
- Flat or percentage combat modifiers.
- Path Power for one or more Paths.
- Path Resistance for one or more Paths.
- Healing, recovery, or status modifiers.
- A unique passive effect.

The actual equipment slot list remains governed by the V19 equipment structure. This architecture does not create or rename equipment slots.

## 9.2 Item grade and item level

- Item grade and item level determine the base values stored in the item template.
- They do not apply a second hidden multiplier during combat calculation.
- This prevents the same grade or level progression from being counted twice.
- Requirements to equip an item are checked separately from its combat contribution.

## 9.3 Quality

Quality is a score from `0` to `100`.

`Quality Factor = 0.80 + (0.004 × Quality Score)`

- Quality `0` gives `0.80×`.
- Quality `50` gives `1.00×`.
- Quality `100` gives `1.20×`.

## 9.4 Enhancement

Enhancement ranges from `+0` to `+20`.

`Enhancement Factor = 1 + (0.03 × Enhancement Level)`

`Final Enhanced Base Stat = floor(Base Item Stat × Quality Factor × Enhancement Factor)`

- Enhancement affects the item's base combat stats only.
- Affix values and unique passive effects are not multiplied by Quality Factor or Enhancement Factor.
- Maximum Enhancement Factor at `+20` is `1.60×`.

## 9.5 Affixes and special options

Affixes use the same modifier definitions as the character sheet. An affix may add a flat value, a percentage modifier, Path Power, Path Resistance, or an explicit effect.

- Affixes are applied once.
- An affix that changes a derived stat does not also add the same value directly to damage a second time.
- Unique effects have an `Exclusive Group` identifier.
- Only the strongest active effect in the same Exclusive Group applies.

---

# 10. Combat Identity

## 10.1 Damage Channel

A damage component uses one of these channels:

- Physical
- Mantra
- True Damage

Physical and Mantra are mitigated by their matching DEF values. True Damage bypasses both.

## 10.2 Attack Identity

Attack Identity describes how an attack is delivered. It is separate from its damage channel.

| Attack Identity | Execution behavior |
|---|---|
| Direct | Resolves immediately at the target or contact point |
| Projectile | Travels from source to target; hit resolves on collision |
| Area | Resolves against eligible targets inside a defined area |
| Field | Creates a persistent zone that resolves repeated ticks |
| Summon | Creates an independent combat entity or construct that uses its own attack events |
| Reactive | Executes when its declared trigger condition is met |

Every offensive skill has exactly one primary Attack Identity. A skill may include secondary visual or area properties, but those do not change its primary identity.

## 10.3 Equipment Path

Equipment Path contains six fixed identifiers:

- Canglong Tianming Dao
- Canglang Tianyan Dao
- Beiming Xuanji Dao
- Wanling Huayuan Dao
- Taixu Yunheng Dao
- Guixu Cangming Dao

The display names for those identifiers must use the exact six names defined in the Meridian Web. Do not create new names. Combat calculations use the stable Path ID, while the player-facing display uses the corresponding Meridian Web name.

---

# 11. Skill Definition

Every skill is represented by structured metadata and one or more execution components.

## 11.1 Skill Metadata

Each skill stores:

- Skill ID
- Skill Name
- Skill Type
- Attack Identity
- Skill Path: one of the six named Paths or Pathless
- Target Type
- Target Faction: Self, Ally, Enemy, or Any
- Range
- Area Geometry and Size
- Maximum Target Count
- Resource Cost
- Cast Time
- Skill Delay
- Cooldown
- Hit Count
- Hit Interval
- Can Critical
- Guaranteed Hit
- Effect Package

### Skill Type

- Active Damage
- Active Utility
- Buff
- Debuff
- Healing
- Passive
- Reactive

## 11.2 Targeting

Target Type uses one of these definitions:

- Self
- Single Target
- Multiple Targets
- Ground Target
- Self-Centered Area
- Line
- Cone
- Circle
- Rectangle

Target Faction determines which units can be selected. Range determines the maximum valid distance. Area Geometry determines which additional units are affected after the initial target or point is selected.

## 11.3 Damage Components

A skill can contain any combination of the following components:

### Physical Component

- Physical Coefficient
- Flat Physical Damage
- Hit Count
- Hit Distribution
- Can Critical
- Can Deadly

### Mantra Component

- Mantra Coefficient
- Flat Mantra Damage
- Hit Count
- Hit Distribution
- Can Critical
- Can Deadly

### True Damage Component

- True Damage Coefficient
- Source ATK: Physical, Mantra, or None
- Flat True Damage
- Hit Count
- Hit Distribution
- Can Critical
- Can Deadly

A component may be omitted when the skill does not deal that type of damage. `Can Deadly` defaults to `false`; it may be `true` only when `Can Critical` is also `true`.

## 11.4 Coefficient and Hit Distribution

- A component's Coefficient is its total multiplier across all of that component's hits.
- Hit Distribution divides that total coefficient across individual hits.
- All hit weights for one component must sum to exactly `1.0`.
- If no custom distribution is specified, the coefficient is split equally across its hits.

`Hit Coefficient = Total Component Coefficient × Hit Weight`

Example: a Physical component has a total coefficient of `2.40` over four equal hits.

- Each hit weight is `0.25`.
- Each hit coefficient is `2.40 × 0.25 = 0.60`.
- The four hits together retain a total coefficient of `2.40`, not `9.60`.

Every hit resolves its own accuracy, critical, defense, Path, and damage variance checks.

## 11.5 Execution

### Casting

- Casting is the preparation time before a skill begins execution.
- CTR reduces Casting.
- A skill with zero Base Cast Time cannot be made negative.

### Skill Delay

- Skill Delay is the post-execution action recovery lock.
- SDR reduces Skill Delay.
- Skill Delay is separate from Cooldown.

### Cooldown

- Cooldown is the time before the same skill can be used again.
- CDR reduces Cooldown.
- Cooldown begins when the skill successfully enters execution.
- An interrupted cast does not trigger the skill's effects. It consumes Qi only if the skill's metadata explicitly marks `Cost On Cast Start`.

### Hit Interval

- Hit Interval is the time between consecutive hits in a multi-hit component.
- Hit Interval is not reduced by CTR, SDR, or CDR.
- A skill with one hit has no Hit Interval.

## 11.6 Buff, Debuff, Healing, and Utility Components

A skill may attach one or more effects to a successful execution:

- Stat buff.
- Stat debuff.
- Control status.
- Damage-over-time status.
- Healing.
- Shield.
- Resource restoration.
- Movement or displacement.
- Path Power or Path Resistance modifier.

Each effect stores magnitude, duration, target rule, stacking rule, status chance, and immunity behavior. These effects use the common rules in Sections 7 and 8 rather than implementing separate formulas per skill.

---

# 12. Worked Calculation Example

This section also checks the level gate and the two rare/advanced Critical outcomes. These values demonstrate the formula; they are not balance targets.

### Critical Capacity and Chain examples

At `Critical Damage = 200%`:

| Effective Critical Rate | Critical Chain Power | Final Critical Multiplier |
|---:|---:|---:|
| `100%` | `1.0` | `3.0×` |
| `200%` | `2.0` | `5.0×` |
| `400%` | `3.0` | `7.0×` |
| `800%` | `4.0` | `9.0×` |
| `1,600%` | `5.0` | `11.0×` |
| `3,200%` | `6.0` | `13.0×` |
| `6,400%` | `7.0` | `15.0×` |
| `12,800%` | `8.0` | `17.0×` |

For a character with `500%` Raw Critical Rate:

| Level | Capacity | Overflow converted to stats | Temporary bonus per Primary Attribute | Effective Critical Rate |
|---:|---:|---:|---:|---:|
| 100 | `400%` | `100` points | `+14.2857` | `400%` |
| 101 | `406.03%` | `93.97` points | `+13.4243` | `406.03%` |
| 115 | `496.75%` | `3.25` points | `+0.4643` | `496.75%` |
| 116 | `503.68%` | `0` points | `+0` | `500%` |

When this character advances from Level `100` to `101`, Capacity increases by `6.03` percentage points. Exactly `6.03` temporary attribute points are revoked (`0.8614` from each of the seven attributes), and `6.03%` Critical Rate becomes usable again. At Level `116`, all overflow allocation is revoked and the full `500%` Raw Critical Rate is usable. No revoked points remain on the character.

At Level `666`, the Critical Rate Capacity is `13,406.68%`; its Critical Chain Power is approximately `8.0668`, producing approximately `17.13×` at `200%` Critical Damage when the character's Effective Critical Rate reaches the full Capacity.

### Deadly Damage examples

For a Standard mob with `1,000,000` Max HP, one successful Deadly proc deals `30,000–50,000` raw bonus damage. For an Elite mob with the same Max HP, it deals `15,000–25,000`. For a Boss, it deals `6,000–10,000`. Those raw ranges are independent of the attacker's level.

The trigger chance is `0.05%` after an eligible successful Critical, so the Deadly roll is much rarer than a Critical at the top of the Critical Chain. These sample damage values are pre-shield; shields absorb Deadly Damage normally.

---

This example demonstrates one Physical multi-hit skill. It is a formula check, not a character build target.

### Attacker

- Level: `100`
- STR: `200`
- DEX: `100`
- Physical Weapon Power: `120`
- Net Physical ATK Modifier: `0%`
- Global Damage Bonus: `5%`
- Damage Potential: `100%`
- Potential: `100%`
- Skill Path: `Canglong Tianming Dao`
- Critical result: non-critical

`Physical ATK = 120 + (1.20 × 200) + (0.35 × 100) + (0.35 × 100)`

`Physical ATK = 430`

### Skill

- Total Physical Coefficient: `1.50`
- Hit Count: `2`
- Hit Distribution: equal
- Per-hit coefficient: `1.50 × 0.50 = 0.75`

`Raw Damage per hit = 430 × 0.75 = 322.5`

### Path interaction

The target defends with `Canglang Tianyan Dao`. Canglong Tianming Dao has advantage against Canglang Tianyan Dao.

`Path Multiplier = 1.20`

### Target defense

- Base Physical DEF: `500`
- Net DEF Modifier: `0%`
- Defense Potential Multiplier: `1.0`
- Piercing: `10%`
- Flat Defense Shred: `0`

`True Physical Defense = 500 × 1.0 × (1 - 0.10) = 450`

`Damage Mitigation Multiplier = 1000 ÷ (1000 + 450) = 0.689655`

### Final damage before random variance

`Damage Before Defense = 322.5 × 1.05 × 1.0 × 1.20 × 1.0 = 406.35`

`Final Damage per hit = 406.35 × 0.689655 = 280.24`

The two hits deal approximately `560` total damage before the independent random variance rolls and final rounding.

---

# 13. Final Architecture Tree

```text
COMBAT SYSTEM
|
+-- 1. Character Stat Architecture
|   +-- Base Attributes
|   |   +-- STR
|   |   +-- NEI
|   |   +-- AGI
|   |   +-- DEX
|   |   +-- VIT
|   |   +-- END
|   |   +-- LCK
|   |
|   +-- Derived Combat Values
|       +-- Physical ATK
|       +-- Physical DEF
|       +-- Mantra ATK
|       +-- Mantra DEF
|       +-- Accuracy
|       +-- Evasion
|       +-- Maximum HP
|       +-- Maximum Qi
|
+-- 2. Modifier System
|   +-- Combat Timing
|   |   +-- CTR
|   |   +-- SDR
|   |   +-- CDR
|   +-- Offensive
|   |   +-- Critical Rate and Level Capacity
|   |   +-- Critical Damage
|   |   +-- Critical Chain
|   |   +-- Deadly Damage
|   |   +-- Piercing
|   +-- Resource
|   |   +-- Qi Efficiency
|   |   +-- Regen Potential
|   +-- Potential
|   |   +-- Potential
|   |   +-- Damage Potential
|   |   +-- Defense Potential
|   +-- Path Modifiers
|       +-- Path Power 1-6
|       +-- Path Resistance 1-6
|
+-- 3. Resource System
|   +-- HP
|   +-- Qi
|   +-- Natural Regeneration
|   +-- Healing
|   +-- Lifesteal and Event Recovery
|   +-- Shields
|
+-- 4. Combat Interaction
|   +-- Accuracy and Evasion
|   +-- Critical Resolution and Critical Chain
|   +-- Deadly Damage Trigger
|   +-- Status Accuracy and Resistance
|   +-- Buff and Debuff Stacking
|   +-- Crowd-Control Diminishing Returns
|   +-- Damage-over-Time
|
+-- 5. Path System
|   +-- Canglong Tianming Dao
|   +-- Canglang Tianyan Dao
|   +-- Beiming Xuanji Dao
|   +-- Wanling Huayuan Dao
|   +-- Taixu Yunheng Dao
|   +-- Guixu Cangming Dao
|   +-- Six-Path Counter Cycle
|   +-- Path Power and Resistance
|
+-- 6. Combat Calculation
|   +-- Physical Damage
|   +-- Mantra Damage
|   +-- True Damage
|   +-- True Defense
|   +-- Piercing
|   +-- Damage Mitigation
|   +-- Damage Variance and Rounding
|
+-- 7. Equipment Integration
|   +-- Base Combat Contributions
|   +-- Grade and Item Level Templates
|   +-- Quality
|   +-- Enhancement
|   +-- Affixes and Special Options
|   +-- Path Power and Resistance
|
+-- 8. Combat Identity
|   +-- Damage Channel
|   |   +-- Physical
|   |   +-- Mantra
|   |   +-- True Damage
|   +-- Attack Identity
|   |   +-- Direct
|   |   +-- Projectile
|   |   +-- Area
|   |   +-- Field
|   |   +-- Summon
|   |   +-- Reactive
|   +-- Equipment Path
|       +-- Canglong Tianming Dao
|       +-- Canglang Tianyan Dao
|       +-- Beiming Xuanji Dao
|       +-- Wanling Huayuan Dao
|       +-- Taixu Yunheng Dao
|       +-- Guixu Cangming Dao
|
+-- 9. Skill Definition
    +-- Skill Metadata
    +-- Targeting
    +-- Resource Cost
    +-- Physical Component
    +-- Mantra Component
    +-- True Damage Component
    +-- Hit Distribution
    +-- Buff/Debuff/Healing/Shield Effects
    +-- Casting
    +-- Skill Delay
    +-- Hit Interval
    +-- Cooldown
```

---

# 14. Implementation Invariants

These rules must remain true in every implementation.

1. Physical ATK is checked against Physical DEF; Mantra ATK is checked against Mantra DEF.
2. A skill's total component coefficient is distributed across its hits. The coefficient is never applied in full to every hit unless the hit distribution explicitly assigns the full weight to that hit.
3. Path identity is always Canglong Tianming Dao–Guixu Cangming Dao or Pathless. No elemental labels are introduced.
4. The six-Path counter cycle is fixed and deterministic.
5. Potential, Damage Potential, and Defense Potential each have one authoritative value. Potential is not duplicated in two modifier sources.
6. True Damage bypasses defense; normal Physical and Mantra damage do not.
7. Piercing is applied once, during True Defense calculation.
8. Defense-based damage reduction cannot exceed `75%`.
9. Effective Critical Rate cannot exceed `Critical Rate Capacity(L) = 100 + 0.03 × L²`; Capacity itself grants no Critical Rate.
10. Raw Critical Rate above Capacity is converted 1:1 into a temporary stat budget and divided equally across all seven Primary Attributes. The allocation is recalculated and automatically revoked as Capacity increases or Critical Rate sources change.
11. Critical Overflow Allocation is excluded from Raw Critical Rate inputs, cannot recursively generate more overflow, and is never stored as permanent attribute growth. The character cannot retain both revoked attribute points and the restored Critical Rate.
12. Critical Chain amplifies only the Critical bonus portion, uses logarithmic scaling, and never changes Hit Count. Critical Damage remains capped at `200%`.
13. Deadly Damage can trigger only after an eligible successful Critical, uses Target Max HP and Target Rank Factor, and is not scaled by attacker level or ordinary damage modifiers.
12. Same effect IDs do not stack magnitude. Exclusive Groups permit only the strongest effect.
13. Multi-hit components resolve each hit independently.
14. Equipment base values are scaled by Quality and Enhancement once. Grade and Item Level are already represented in the item template.
15. All damage, healing, status, timing, and resource changes use the shared formulas in this document. Individual skills provide parameters, not replacement calculation rules.

---

# 15. Reference Basis

The following community pages were used to identify structural patterns. They are player-maintained documentation and should not be treated as official confirmation of every formula. Where the community page labels a value as estimated, tested, or unverified, this architecture uses an independently defined Merzkava rule instead of presenting that value as an Elemental formula.

- [Elemental 2D MMORPG — Status](https://w.atwiki.jp/elemental2dmmorpg/pages/94.html)  
  Attribute-to-stat relationships, HP, recovery, attack delay, cooldown, critical values, attack attributes, and resistance attributes.

- [Elemental 2D MMORPG — Damage Calculation](https://w.atwiki.jp/elemental2dmmorpg/pages/44.html)  
  Separate Physical/Magic damage, skill coefficients, defense-dependent mitigation, critical multipliers, and attribute matchups. The page itself describes some deductions as estimates from player testing.

- [Elemental 2D MMORPG — All Skills](https://w.atwiki.jp/elemental2dmmorpg/pages/93.html)  
  Skill target types, Physical/Magic coefficients, hit counts, cooldowns, buff/debuff values, and control effects.

- [Elemental 2D MMORPG — Equipment](https://w.atwiki.jp/elemental2dmmorpg/pages/72.html)  
  Equipment grade, condition, quality, item level, enhancement, affixes, and special options.

- [Elemental 2D MMORPG — Runes](https://w.atwiki.jp/elemental2dmmorpg/pages/42.html)  
  Equipment augmentation, combination effects, and aura-style modifiers. Its Critical discussion analyzes Critical Rate in the `100–500%` range and estimates the value of Critical Rate versus Critical Damage while accounting for the community-described Double/Triple options.

- [Elemental 2D MMORPG — Game Specifications](https://w.atwiki.jp/elemental2dmmorpg/pages/98.html)  
  Community description of the conditions for Double and Triple Critical options and their reported proc frequencies.

- [Elemental 2D MMORPG — Player Discussion](https://w.atwiki.jp/elemental2dmmorpg/pages/52.html)  
  Player discussion of derived stat inheritance, attack/recovery effects, immunities, and combat behavior.

---

**End of Combat System Architecture v1.4**
