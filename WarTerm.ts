import Player from '@civ-clone/core-player/Player';
import Term from '@civ-clone/core-deal/Term';

/** War on a third player (`against`), which its giver goes to as the deal is made. */
export class WarTerm extends Term {
  private _against: Player;

  constructor(from: Player, to: Player, against: Player) {
    super(from, to);

    this._against = against;

    this.addKey('against');
  }

  against(): Player {
    return this._against;
  }

  /** A deal may have several, each on a different player, or the same war from each of the two. */
  isSameAs(other: Term): boolean {
    return (
      other instanceof WarTerm &&
      other.from() === this.from() &&
      other.against() === this._against
    );
  }
}

export default WarTerm;
