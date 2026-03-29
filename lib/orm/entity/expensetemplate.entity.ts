import { Entity, PrimaryGeneratedColumn, Column, BaseEntity, OneToMany, JoinColumn, ManyToOne } from 'typeorm';
import { ExpenseServiceOperation } from './expense_serviceoperation.entity';
import { User } from './user';

@Entity("Expense_Template")
export class ExpenseTemplateEntity extends BaseEntity {

    @PrimaryGeneratedColumn()
    ID: number

    @Column({ type: 'int' })
    operationID: number

    @Column({ type: "nvarchar", length: 100 })
    title: String

    @Column({type: 'boolean'})
    isCustomer: boolean

    @Column({type: 'boolean'})
    isShipper: boolean

    @Column({type: 'boolean'})
    isClearance: boolean

    @Column({type: 'boolean'})
    isSpecialtemp: boolean

    @Column({type: 'boolean'})
    isCommodity: boolean
    
    @Column({type: 'boolean'})
    isSaveZeronum: boolean

    @Column({ type: "int", default: () => 1, nullable: true })
    isActive: number

    @Column({
        type: 'text',
        nullable: true
    })
    lastmodify_by: string

    @OneToMany(type => ExpenseServiceOperation, servicetemplate => servicetemplate.service)
    @JoinColumn()
    servicetemplate: ExpenseServiceOperation[]


    @ManyToOne(type => User)
    @JoinColumn({ name: "operationID" })
    operation: User

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdDate: String;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    modify_date: String
}