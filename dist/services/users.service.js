"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const user_repository_1 = require("../repositories/user.repository");
class UsersService {
    constructor() {
        this.userRepository = new user_repository_1.UserRepository();
    }
    async getAll(attributes) {
        try {
            return await this.userRepository.get();
        }
        catch (error) {
            console.error("Error in fetching users:", [error]);
            throw new Error(error.message);
        }
    }
    async store(attributes) {
        try {
            return await this.userRepository.store(attributes);
        }
        catch (error) {
            console.error("Error in store user:", [error]);
            throw new Error(error.message);
        }
    }
    async getById(id) {
        try {
            return await this.userRepository.getById(id);
        }
        catch (error) {
            console.error("Error in fetch user by id:", [error]);
            throw new Error(error.message);
        }
    }
    async getByEmail(email) {
        try {
            return await this.userRepository.getByEmail(email);
        }
        catch (error) {
            console.error("Error in fetch user by email:", [error]);
            throw new Error(error.message);
        }
    }
}
exports.UsersService = UsersService;
//# sourceMappingURL=users.service.js.map