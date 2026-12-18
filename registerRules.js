"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = void 0;
const Effect_1 = require("@civ-clone/core-rule/Effect");
const carryOut_1 = require("@civ-clone/core-deal/carryOut");
const TermOrder_1 = require("@civ-clone/core-deal/Rules/TermOrder");
const TermValid_1 = require("@civ-clone/core-deal/Rules/TermValid");
const criteria_1 = require("@civ-clone/core-deal/criteria");
const WarTerm_1 = require("./WarTerm");
const defaultGame_1 = require("@civ-clone/core-game/defaultGame");
/** War on a third player as a term in `game`: that it is on a third, and when in a deal it is declared. */
const register = (game) => {
    game.classes.register(WarTerm_1.default);
    game.rules.register(new TermOrder_1.default('base-deal-term-war:order', (0, criteria_1.termIs)(WarTerm_1.default), new Effect_1.default(() => carryOut_1.Order.ThirdPlayer)), new TermValid_1.default('base-deal-term-war:valid', (0, criteria_1.termIs)(WarTerm_1.default), new Effect_1.default((term) => ![term.from(), term.to()].includes(term.against()))));
};
exports.register = register;
// The plugin loader imports each package for this side effect.
(0, exports.register)(defaultGame_1.defaultGame);
exports.default = exports.register;
//# sourceMappingURL=registerRules.js.map