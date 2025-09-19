import 'reflect-metadata';
import { Table, Column, Model, DataType, Length, AllowNull, ForeignKey, BelongsTo, BelongsToMany } from "sequelize-typescript";
import Category from "./category";
import { Lead } from './lead';
import { LeadProduct } from './lead.product';

@Table({ tableName: 'products', paranoid: true, defaultScope: { attributes :{ exclude: ['createdAt', 'updatedAt', 'deletedAt'] } } })
export default class Product extends Model {
    @AllowNull(false)
    @Length({ min: 1, max: 255 })
    @Column({ type: DataType.STRING(255), field: "name", unique: true })
    name!: string;

    @ForeignKey(() => Category)
    @AllowNull(true)
    @Column({ type: DataType.INTEGER, field: "category_id" })
    category_id!: number;

    @AllowNull(false)
    @Column({ type: DataType.ENUM('service', 'goods'), field: "type" })
    type!: string;


    @AllowNull(false)
    @Column({ type: DataType.INTEGER, field: "quantity" })
    quantity!: number;

    @AllowNull(false)
    @Length({ max: 255 })
    @Column({ type: DataType.STRING(255), field: "sku", unique: true })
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

    @BelongsToMany(() => Lead, { 
        through: () => LeadProduct,
        foreignKey: 'product_id', 
        otherKey: 'lead_id',
        as: 'leads', 
        timestamps: false 
    })  
    public leads!: Lead[];
}
