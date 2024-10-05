"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const express_1 = __importDefault(require("express"));
const config_1 = __importDefault(require("./config/config"));
const database_1 = __importDefault(require("./config/database"));
const routes_1 = __importDefault(require("./routes/routes"));
class App {
    constructor() {
        this.app = (0, express_1.default)();
        this.port = config_1.default.PORT;
        this.middlewares();
        this.init();
        this.dbconnect();
    }
    init() {
        new routes_1.default(this.app);
        this.start();
    }
    start() {
        try {
            this.app.listen(this.port, () => {
                console.log('App is running on ' + `http://127.0.0.1:${this.port}`);
            });
        }
        catch (error) {
            console.log(error);
            process.exit(1); // Exits the process with an error status code
        }
    }
    async dbconnect() {
        try {
            await database_1.default.authenticate();
        }
        catch (error) {
            console.log(error);
        }
    }
    middlewares() {
        // this.app.use(cookieParser());
        this.app.use(express_1.default.urlencoded({ extended: true }));
        this.app.use(express_1.default.json());
        this.app.use(express_1.default.text());
    }
}
const app = new App();
exports.default = app;
function cookieParser() {
    throw new Error('Function not implemented.');
}
//# sourceMappingURL=app.js.map