import 'reflect-metadata';
import { Table, Column, Model, DataType, Length, AllowNull, ForeignKey, BelongsTo } from "sequelize-typescript";
import Category from "./category";
import { Profiling } from './profiling';

@Table({ tableName: 'products', paranoid: true, defaultScope: { attributes :{ exclude: ['category_id','createdAt', 'updatedAt', 'deletedAt'] } } })
export default class Product extends Model {
    @AllowNull(false)
    @Length({ min: 1, max: 50 })
    @Column({ type: DataType.STRING(50), field: "name" })
    name!: string;

    @ForeignKey(() => Category)
    @AllowNull(false)
    @Column({ type: DataType.INTEGER, field: "category_id" })
    category_id!: number;

    @AllowNull(false)
    @Column({ type: DataType.ENUM('drafted', 'published'), field: "type" })
    type!: string;

    @AllowNull(false)
    @Column({ type: DataType.INTEGER, field: "quantity" })
    quantity!: number;

    @AllowNull(false)
    @Length({ max: 50 })
    @Column({ type: DataType.STRING(50), field: "sku", unique: true })
    sku!: string;

    @AllowNull(false)
    @Length({ max: 40 })
    @Column({ type: DataType.STRING(40), field: "identification_code" })
    identification_code!: string;

    @AllowNull(true)
    @Column({ type: DataType.STRING(10), field: "display_price" })
    display_price?: number;

    @AllowNull(true)
    @Column({ type: DataType.STRING(10), field: "selling_price" })
    selling_price?: number;

    @AllowNull(true)
    @Column({ type: DataType.JSON, field: "image" })
    image?: string;

    @AllowNull(true)
    @Length({ max:10 })
    @Column({ type: DataType.STRING(10), field: "weight" })
    weight?: string;

    @AllowNull(true)
    @Length({ max: 255 })
    @Column({ type: DataType.STRING(255), field: "description" })
    description?: string;

    @AllowNull(true)
    @Column({ type: DataType.BOOLEAN, field: "in_stock" })
    in_stock?: boolean;

    @AllowNull(true)
    @Column({ type: DataType.JSON, field: "tags" })
    tags?: string[] | null;

    @AllowNull(true)
    @Column({ type: DataType.ENUM('drafted', 'published'), field: "status" })
    status?: string;

    // Define the relationship with Category
    @BelongsTo(() => Category)
    category!: Category;
}
