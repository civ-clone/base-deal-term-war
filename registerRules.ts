import Effect from '@civ-clone/core-rule/Effect';
import { Order } from '@civ-clone/core-deal/carryOut';
import Term from '@civ-clone/core-deal/Term';
import TermOrder from '@civ-clone/core-deal/Rules/TermOrder';
import TermValid from '@civ-clone/core-deal/Rules/TermValid';
import { termIs } from '@civ-clone/core-deal/criteria';
import Game from '@civ-clone/core-game/Game';
import WarTerm from './WarTerm';
import { defaultGame } from '@civ-clone/core-game/defaultGame';

/** War on a third player as a term in `game`: that it is on a third, and when in a deal it is declared. */
export const register = (game: Game): void => {
  game.classes.register(WarTerm);

  game.rules.register(
    new TermOrder(
      'base-deal-term-war:order',
      termIs(WarTerm),
      new Effect((): number => Order.ThirdPlayer)
    ),
    new TermValid(
      'base-deal-term-war:valid',
      termIs(WarTerm),
      new Effect(
        (term: Term): boolean =>
          ![term.from(), term.to()].includes((term as WarTerm).against())
      )
    )
  );
};

// The plugin loader imports each package for this side effect.
register(defaultGame);

export default register;
