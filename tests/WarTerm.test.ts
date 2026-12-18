import Deal from '@civ-clone/core-deal/Deal';
import Effect from '@civ-clone/core-rule/Effect';
import Game from '@civ-clone/core-game/Game';
import Player from '@civ-clone/core-player/Player';
import Term from '@civ-clone/core-deal/Term';
import TermCarriedOut from '@civ-clone/core-deal/Rules/TermCarriedOut';
import TermInRules from '@civ-clone/core-deal/Rules/TermInRules';
import WarTerm from '../WarTerm';
import { carryOut } from '@civ-clone/core-deal/carryOut';
import { checkDeal } from '@civ-clone/core-deal/settle';
import { expect } from 'chai';
import register from '../registerRules';

class OtherTerm extends Term {}

const setUp = () => {
  const game = new Game(),
    log: string[] = [],
    [a, b, c, d] = [1, 2, 3, 4].map(() => new Player(game.rules));

  register(game);

  game.rules.register(
    new TermInRules(new Effect((): boolean => true)),
    new TermCarriedOut(
      new Effect((term: Term) => void log.push(term.constructor.name))
    )
  );

  return {
    a,
    b,
    c,
    d,
    game,
    log,
    reason: (...terms: Term[]) =>
      checkDeal(new Deal(a, b, ...terms), game.rules)?.reason,
  };
};

describe('WarTerm', (): void => {
  it('is on a third player, never one of the two', (): void => {
    const { a, b, c, reason } = setUp();

    expect(reason(new WarTerm(a, b, c))).undefined;
    expect(reason(new WarTerm(a, b, b))).equal('invalid');
    expect(reason(new WarTerm(a, b, a))).equal('invalid');
  });

  it('may be on several players, or from both of the two', (): void => {
    const { a, b, c, d, reason } = setUp();

    expect(reason(new WarTerm(a, b, c), new WarTerm(a, b, d))).undefined;
    expect(reason(new WarTerm(a, b, c), new WarTerm(b, a, c))).undefined;
    expect(reason(new WarTerm(a, b, c), new WarTerm(a, b, c))).equal(
      'repeated'
    );
  });

  it('is declared after what the two hand each other', async (): Promise<void> => {
    const { a, b, c, game, log } = setUp();

    await carryOut(
      new Deal(a, b, new WarTerm(a, b, c), new OtherTerm(b, a)),
      game.rules
    );

    expect(log).eql(['OtherTerm', 'WarTerm']);
  });

  it('is known to a saved game', (): void => {
    expect(setUp().game.classes.get('WarTerm')).equal(WarTerm);
  });
});
