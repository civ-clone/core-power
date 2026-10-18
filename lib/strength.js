"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.militaryPower = exports.militaryStrength = exports.strength = void 0;
const MilitaryStrength_1 = require("../Rules/MilitaryStrength");
const add = (a, b) => ({
    attack: a.attack + b.attack,
    defence: a.defence + b.defence,
});
const none = () => ({ attack: 0, defence: 0 });
// What one unit adds: every `MilitaryStrength` match added together.
const strength = (unit, ruleRegistry) => ruleRegistry.process(MilitaryStrength_1.default, unit).reduce(add, none());
exports.strength = strength;
// The attack and defence of `units` added together. The caller picks the units: a player's, or a player's on one
//  land mass, so this needs no knowledge of where units are.
const militaryStrength = (units, ruleRegistry) => units.reduce((total, unit) => add(total, (0, exports.strength)(unit, ruleRegistry)), none());
exports.militaryStrength = militaryStrength;
// `militaryStrength` as one number, attack and defence together.
const militaryPower = (units, ruleRegistry) => {
    const { attack, defence } = (0, exports.militaryStrength)(units, ruleRegistry);
    return attack + defence;
};
exports.militaryPower = militaryPower;
exports.default = exports.militaryPower;
//# sourceMappingURL=strength.js.map