"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRepository = void 0;
const user_1 = __importDefault(require("../models/user"));
const base_repository_1 = require("./base.repository");
class UserRepository extends base_repository_1.BaseRepository {
    async get(attributes) {
        try {
            return user_1.default.findAll();
        }
        catch (error) {
            console.error("Error in fetching users:", [error]);
            throw new Error(error.message);
        }
    }
    async store(attributes) {
        try {
            const user = await user_1.default.create({ ...attributes });
            if (!user) {
                throw new Error("Unable to store user");
            }
            return user;
        }
        catch (error) {
            console.error("Error in store user:", [error]);
            throw new Error(error.mssage);
        }
    }
    async getById(id) {
        try {
            const user = await user_1.default.findByPk(id);
            if (!user) {
                throw new Error("Unable to fetch user by id");
            }
            return user;
        }
        catch (error) {
            console.error("Error in fetch user by id:", [error]);
            throw new Error(error.message);
        }
    }
    async getByEmail(email) {
        try {
            return await user_1.default.findOne({ where: { email: email } });
        }
        catch (error) {
            console.error("Error in fetch user by email:", [error]);
            throw new Error(error.message);
        }
    }
}
exports.UserRepository = UserRepository;
//# sourceMappingURL=user.repository.js.map