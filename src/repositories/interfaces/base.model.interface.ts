// src/interfaces/base.model.interface.ts
import { FindOptions } from "sequelize";

export interface IBaseModel {
  count(options: FindOptions): Promise<number>;
  findAll(options: FindOptions): Promise<any[]>;
  findOne(options: FindOptions): Promise<any | null>;
  rawAttributes?: Record<string, any>;  // ✅ Add this line
}
