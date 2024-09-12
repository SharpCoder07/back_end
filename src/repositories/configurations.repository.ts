import { Configurations } from "../models/configurations";

export class ConfigurationRepository {
    public async index(): Promise<Configurations[]> {
        try {
            const result = await Configurations.findAll();
            return result;
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    public async show(id: number): Promise<Configurations> {
        try {
            const result = await Configurations.findByPk(id, { attributes: ["id", "name", "type", "value"] });
            return result;
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    public async create(data: any): Promise<Configurations> {
        try {
            const result = await Configurations.create({
                name: data.name,
                type: data.type,
                value: data.value
            });
            return result;
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    public async update(id: number, data: any): Promise<Number> {
        try {
            const result = await Configurations.update(data, { where: { id: id } });
            return result[0];
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    public async delete(id: number): Promise<number> {
        try {
            const result = await Configurations.destroy({ where: { id: id } });
            return result;
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }
}