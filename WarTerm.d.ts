import Player from '@civ-clone/core-player/Player';
import Term from '@civ-clone/core-deal/Term';
/** War on a third player (`against`), which its giver goes to as the deal is made. */
export declare class WarTerm extends Term {
  private _against;
  constructor(from: Player, to: Player, against: Player);
  against(): Player;
  /** A deal may have several, each on a different player, or the same war from each of the two. */
  isSameAs(other: Term): boolean;
}
export default WarTerm;
