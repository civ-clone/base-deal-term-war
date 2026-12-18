"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WarTerm = void 0;
const Term_1 = require("@civ-clone/core-deal/Term");
/** War on a third player (`against`), which its giver goes to as the deal is made. */
class WarTerm extends Term_1.default {
    constructor(from, to, against) {
        super(from, to);
        this._against = against;
        this.addKey('against');
    }
    against() {
        return this._against;
    }
    /** A deal may have several, each on a different player, or the same war from each of the two. */
    isSameAs(other) {
        return (other instanceof WarTerm &&
            other.from() === this.from() &&
            other.against() === this._against);
    }
}
exports.WarTerm = WarTerm;
exports.default = WarTerm;
//# sourceMappingURL=WarTerm.js.map