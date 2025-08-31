import { Table, Column, ForeignKey, Model, DataType, BelongsTo } from 'sequelize-typescript';
import Product from './product';
import { Lead } from './lead';



@Table({ tableName: 'lead_product', timestamps: true }) 
export class LeadProduct extends Model {
  @ForeignKey(() => Lead)
  @Column(DataType.INTEGER)
  lead_id!: number | string;

  @ForeignKey(() => Product)
  @Column(DataType.INTEGER)
  product_id!: number | string;

  @Column({
    type: DataType.INTEGER,
    field: 'quantity',
  })
  quantity!: number;

  @BelongsTo(() => Lead)
  lead!: Lead;

  @BelongsTo(() => Product)
  product!: Product;

}