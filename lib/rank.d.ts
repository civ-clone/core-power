import Player from '@civ-clone/core-player/Player';
import RuleRegistry from '@civ-clone/core-rule/RuleRegistry';
export declare const rank: (
  player: Player,
  ruleRegistry: RuleRegistry
) => number;
export declare const rankings: (
  players: Player[],
  ruleRegistry: RuleRegistry
) => Player[];
export default rank;
