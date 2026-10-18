import { militaryPower, militaryStrength, strength } from '../lib/strength';
import { rank, rankings } from '../lib/rank';
import Criterion from '@civ-clone/core-rule/Criterion';
import Effect from '@civ-clone/core-rule/Effect';
import Player from '@civ-clone/core-player/Player';
import Rank from '../Rules/Rank';
import RuleRegistry from '@civ-clone/core-rule/RuleRegistry';
import MilitaryStrength from '../Rules/MilitaryStrength';
import Unit from '@civ-clone/core-unit/Unit';
import { expect } from 'chai';

// Stand-ins: the rules here only compare identities, so nothing needs a game.
const unit = (attack: number, defence: number) =>
  ({ attack, defence } as unknown as Unit);

describe('rank', () => {
  it('adds every Rank match together, and is 0 with none', () => {
    const ruleRegistry = new RuleRegistry(),
      player = new Player(ruleRegistry),
      other = new Player(ruleRegistry);

    expect(rank(player, ruleRegistry)).equal(0);

    ruleRegistry.register(
      new Rank(new Effect(() => 3)),
      new Rank(
        new Criterion((of: Player) => of === player),
        new Effect(() => 8)
      )
    );

    expect(rank(player, ruleRegistry)).equal(11);
    expect(rank(other, ruleRegistry)).equal(3);
  });

  it('orders players from the highest score, a tie going to the one listed first', () => {
    const ruleRegistry = new RuleRegistry(),
      [a, b, c] = [1, 2, 3].map(() => new Player(ruleRegistry)),
      scores = new Map([
        [a, 5],
        [b, 9],
        [c, 5],
      ]);

    ruleRegistry.register(
      new Rank(new Effect((player: Player) => scores.get(player)!))
    );

    expect(rankings([a, b, c], ruleRegistry)).eql([b, a, c]);
    expect(rankings([c, b, a], ruleRegistry)).eql([b, c, a]);
  });
});

describe('strength', () => {
  const setUp = () => {
    const ruleRegistry = new RuleRegistry(),
      excluded = unit(99, 99);

    ruleRegistry.register(
      new MilitaryStrength(
        new Criterion((of: Unit) => of !== excluded),
        new Effect((of: Unit) => ({
          attack: (of as any).attack,
          defence: (of as any).defence,
        }))
      )
    );

    return { excluded, ruleRegistry };
  };

  it('is nothing for a unit no rule matches', () => {
    const { excluded, ruleRegistry } = setUp();

    expect(strength(excluded, ruleRegistry)).eql({ attack: 0, defence: 0 });
  });

  it('adds up the units it is given', () => {
    const { excluded, ruleRegistry } = setUp(),
      units = [unit(1, 1), unit(4, 2), excluded];

    expect(militaryStrength(units, ruleRegistry)).eql({
      attack: 5,
      defence: 3,
    });
    expect(militaryPower(units, ruleRegistry)).equal(8);
    expect(militaryPower([], ruleRegistry)).equal(0);
  });

  it('adds several matches for the same unit', () => {
    const { ruleRegistry } = setUp(),
      veteran = unit(2, 2);

    ruleRegistry.register(
      new MilitaryStrength(
        new Criterion((of: Unit) => of === veteran),
        new Effect(() => ({ attack: 1, defence: 0 }))
      )
    );

    expect(strength(veteran, ruleRegistry)).eql({ attack: 3, defence: 2 });
  });
});
