"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const healthRoutes = (0, express_1.Router)();
healthRoutes.get('/', (req, res) => {
    res.send("Health is good");
});
exports.default = healthRoutes;
//# sourceMappingURL=health.routes.js.map