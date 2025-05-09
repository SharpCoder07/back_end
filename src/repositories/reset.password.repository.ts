
import { Op } from "sequelize";
import { log } from "../config/logger.config";
import PasswordReset from "../models/password.reset";
import { BaseRepository } from "./base.repository";


export class ResetPasswordRepository extends BaseRepository<PasswordReset>{

    async findByEmail(email: string) {
        return PasswordReset.findOne({ where: { email } });
    }

    async findByResetToken(tokenHash: string) {
        return PasswordReset.findOne({
            where: {
                token: tokenHash,
                expiredAt: { [Op.gt]: new Date() },
            },
        });
    }
    public async store(attributes: any): Promise<PasswordReset | Error | any>{
        try{
            return await PasswordReset.create(attributes);
        }catch(error: Error | any){
            log.error("Error in create PasswordReset", error)
            throw new Error(error.message);
        }
    }

    public async update(id: number | string, attributes: any): Promise<PasswordReset | Error | any>{
        try{
            const password_reset =  await PasswordReset.update(attributes, {where: {id}});
            return await this.findById(id);
        }catch(error: Error | any){
            log.error("Error in update PasswordReset", error)
            throw new Error(error.message);
        }
    }
    public async destroy(id: number | string): Promise<number | any> {
        try {
            return await PasswordReset.destroy({ where: { id } });
        } catch (error: any) {
            log.error('Error in delete PasswordReset:', error);
            throw new Error(error.message);
        }
    }
}