import 'reflect-metadata';
import { AllowNull, BelongsTo, Column, DataType, ForeignKey, Model, Table, HasMany, Scopes } from "sequelize-typescript";
import Plan from './plan';
import { DateWithTime } from '../utils/date.with.time';
import { SubscriptionTicket } from './subscription.ticket';
import Customer from './customer';
@Table({ tableName: 'subscriptions', paranoid: true, defaultScope: { attributes: { exclude: [ 'createdAt', 'updatedAt', 'deletedAt'] } } })

export default class Subscription extends Model {
    @AllowNull(false)
    @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
    id!: number;

    @AllowNull(false)
    @ForeignKey(() => Customer)
    @Column({ type: DataType.INTEGER, field: "customer_id" })
    customer_id!: number;

    @AllowNull(false)
    @ForeignKey(() => Plan)
    @Column({ type: DataType.INTEGER, field: "plan_id" })
    plan_id!: number;

    @DateWithTime({allowNull: false})
    start_date!: Date;

    @DateWithTime({allowNull: false})
    end_date!: Date;

    @AllowNull(false)
    @Column({ type: DataType.ENUM('active', 'inactive'), field: "status",  defaultValue: 'active' })
    status!: string;

    @BelongsTo(() => Plan, { foreignKey: 'plan_id', as: 'plan' })
    plan!: Plan[]

    @BelongsTo(() => Customer, { foreignKey: 'customer_id', as: 'customer' })
    customer!: Customer;

    @HasMany(() => SubscriptionTicket, { foreignKey: 'subscription_id' })
    subscriptionTickets!: SubscriptionTicket


}
