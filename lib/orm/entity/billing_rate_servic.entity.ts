import { Entity, PrimaryGeneratedColumn, Column, BaseEntity, OneToOne, OneToMany, JoinColumn, ManyToOne } from 'typeorm';
import { BillingRate } from './billing_rate.entity';
import { Billing } from './billing.entity';
import { BillingServiceContainer } from './billing_service_container.entity';

@Entity("tblBillingRateService")
export class BillingRateService extends BaseEntity {
    @PrimaryGeneratedColumn()
    ID: number

    @Column({
        type: 'bigint',
        nullable: true
    })
    rateID: number

    @Column({
        type: 'bigint',
        nullable: true
    })
    billingID: Number

    @Column({
        type: 'bigint',
        nullable: true
    })
    templateID: Number

    @Column({
        type: 'double',
        nullable: true
    })
    Cost: Number

    @Column({
        type: 'double',
        nullable: true
    })
    vatAmount: Number

    @Column({ type: "double" })
    quantity: number

    @Column({
        type: "text"
    })
    Description: String

    @Column({
        type: "double",
        nullable: true
    })
    Type: number

    @Column()
    isFlexible: boolean

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdDate: Date

    @Column({ default: () => 1, nullable: true })
    isActive: number

    @Column({ type: 'int', default: 0, nullable: true })
    sortOrder: number

    @ManyToOne(type => Billing, billing => billing.rateService)
    @JoinColumn({ name: "billingID" })
    billing: Billing

    @ManyToOne(type => BillingRate)
    @JoinColumn({ name: "rateID" })
    ratesBilling: BillingRate

    @OneToMany(() => BillingServiceContainer, sc => sc.service, { cascade: true })
    serviceContainer: BillingServiceContainer[]

}