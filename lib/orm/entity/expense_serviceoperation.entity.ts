import { Entity, PrimaryGeneratedColumn, Column, BaseEntity, JoinColumn, ManyToOne } from 'typeorm';
import { ExpenseTemplateEntity } from './expensetemplate.entity';
import { ExpenseOperation } from './expense_operation.entity';
import { Service_Operation } from './service_operation.entity';

@Entity("Expense_Serviceoperation")
export class ExpenseServiceOperation extends BaseEntity {
    @PrimaryGeneratedColumn()
    ID: number

    @Column({
        type: 'bigint',
        nullable: true
    })
    sopID: number

    @Column({
        type: 'bigint',
        nullable: true
    })
    expenseopsID: number

    @Column({
        type: 'bigint',
        nullable: true
    })
    templateID: number

    @Column({
        type: 'double',
        nullable: true
    })
    Cost: number

    @Column({
        type: 'double',
        nullable: true
    })
    secondCost: number

    @Column({
        type: "text",
    })
    serviceName: string

    @Column({ type: "double" })
    quantity: number

    @Column({
        type: "text"
    })
    Description: string

    @Column({
        type: "double",
        nullable: true
    })
    Type: number

    @Column()
    isFlexible: boolean

    @Column()
    isSecondCost: boolean

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdDate: Date

    @Column({ default: () => 1, nullable: true })
    isActive: number

    @ManyToOne(type => ExpenseOperation, expense => expense.expensetemplate)
    @JoinColumn({ name: "expenseopsID" })
    expense: ExpenseOperation

    @ManyToOne(type => ExpenseTemplateEntity, service => service.servicetemplate)
    @JoinColumn({ name: "templateID" })
    service: ExpenseTemplateEntity

    @ManyToOne(type => Service_Operation)
    @JoinColumn({ name: "sopID" })
    serviceops: Service_Operation

}