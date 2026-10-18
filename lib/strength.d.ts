import { IStrength } from '../Rules/MilitaryStrength';
import RuleRegistry from '@civ-clone/core-rule/RuleRegistry';
import Unit from '@civ-clone/core-unit/Unit';
export declare const strength: (
  unit: Unit,
  ruleRegistry: RuleRegistry
) => IStrength;
export declare const militaryStrength: (
  units: Unit[],
  ruleRegistry: RuleRegistry
) => IStrength;
export declare const militaryPower: (
  units: Unit[],
  ruleRegistry: RuleRegistry
) => number;
export default militaryPower;
