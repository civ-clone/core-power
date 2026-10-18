# core-power

How strong a player is, as two measures made of rules that a ruleset fills in:

- **`Rank`**: the parts of a player's ranking score (`rank(player, ruleRegistry)`), and `rankings(players, ruleRegistry)` to order players by it.
- **`MilitaryStrength`**: what a unit adds to its player's attack and defence (`militaryStrength(units, ruleRegistry)`, `militaryPower(units, ruleRegistry)`). The caller chooses the units, for example a player's units on one land mass.

Both are pure reads: no state, no random numbers.

See `civ1-power` for Civilization's terms.
