"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const auth_routes_1 = __importDefault(require("./auth.routes"));
const health_routes_1 = __importDefault(require("./health.routes"));
const user_routes_1 = __importDefault(require("./user.routes"));
const checkjwt_1 = require("../middlewares/checkjwt");
class Routes {
    constructor(app) {
        this.app = app;
        this.init();
    }
    init() {
        this.app.use('/api/v1/health', health_routes_1.default);
        this.app.use('/api/v1/auth', auth_routes_1.default);
        this.app.use('/api/v1/user', checkjwt_1.CheckJwt.check, user_routes_1.default);
    }
}
exports.default = Routes;
//# sourceMappingURL=routes.js.map