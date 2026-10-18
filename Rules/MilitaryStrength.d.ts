import Rule from '@civ-clone/core-rule/Rule';
import Unit from '@civ-clone/core-unit/Unit';
export interface IStrength {
  attack: number;
  defence: number;
}
export declare class MilitaryStrength extends Rule<[Unit], IStrength> {}
export default MilitaryStrength;
