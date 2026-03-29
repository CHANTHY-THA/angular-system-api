import { Entity, PrimaryGeneratedColumn, Column, BaseEntity, JoinColumn, ManyToOne } from 'typeorm';
import { ThcRequestExpense } from './thcrequest_expense.entity';
import { Container } from './container.entity';
import { ThcService } from './thc_sale_service.entity';
import { PreDefinedField } from './preDefinedField.entity';

@Entity("tblThcRequestCarrier")
export class ThcRequestCarrier extends BaseEntity {
    @PrimaryGeneratedColumn()
    ID: number

    @Column({
        type: 'bigint',
        nullable: true
    })
    thcRequestID: number

    @Column({
        type: 'bigint',
        nullable: true
    })
    containerID: number

    @Column({
        type: 'bigint',
        nullable: true
    })
    serviceItemID: number

    @Column({ type: "double" })
    quantity: number

    @Column({
        type: 'double',
        nullable: true
    })
    amount: number

    @Column({ type: "varchar" })
    containerSize: string

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdDate: Date

    @Column({ default: () => 1, nullable: true })
    isActive: number

    @ManyToOne(type => ThcRequestExpense, thcexpense => thcexpense.thcRequestcarrier)
    @JoinColumn({ name: "thcRequestID" })
    thcexpense: ThcRequestExpense

    @ManyToOne(type => ThcService)
    @JoinColumn({ name: "serviceItemID" })
    serviceItem: ThcService

    @ManyToOne(type => PreDefinedField)
    @JoinColumn({ name: "serviceItemID" })
    description: PreDefinedField

    @ManyToOne(type => Container)
    @JoinColumn({ name: "containerID" })
    container: Container
}