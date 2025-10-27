// src/interfaces/base.model.interface.ts
import { FindOptions } from "sequelize";

export interface IBaseModel {
  count(options: FindOptions): Promise<number>;
  findAll(options: FindOptions): Promise<any[]>;
  rawAttributes?: Record<string, any>;  // ✅ Add this line
}
