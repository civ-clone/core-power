"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rankings = exports.rank = void 0;
const Rank_1 = require("../Rules/Rank");
// The player's ranking score: every `Rank` match added together, 0 if none.
const rank = (player, ruleRegistry) => ruleRegistry
    .process(Rank_1.default, player)
    .reduce((total, value) => total + value, 0);
exports.rank = rank;
// `players` from the highest ranking score to the lowest. A tie goes to the player listed first, so the order is
//  stable for a stable list of players.
const rankings = (players, ruleRegistry) => players
    .map((player, index) => ({
    player,
    index,
    score: (0, exports.rank)(player, ruleRegistry),
}))
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map(({ player }) => player);
exports.rankings = rankings;
exports.default = exports.rank;
//# sourceMappingURL=rank.js.map