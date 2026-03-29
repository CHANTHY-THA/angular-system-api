import { Entity, PrimaryGeneratedColumn, Column, BaseEntity, OneToMany, JoinColumn, ManyToOne } from 'typeorm';
import { Booking } from './booking.entity';
import { ExpenseServiceOperation } from './expense_serviceoperation.entity';
import { Office } from './office.entity';
import { PreDefinedField } from './preDefinedField.entity';
import { User } from './user';

@Entity("ExpenseOperation")
export class ExpenseOperation extends BaseEntity {
    @PrimaryGeneratedColumn()
    ID: number

    @Column({ type: 'int', nullable: true })
    bookingID: number

    @Column({ type: "nvarchar", length: 100, unique: true })
    CKSNFile: String

    @Column({ type: "nvarchar", length: 100, unique: true })
    EXFile: String

    @Column({ type: 'int' })
    operationID: number

    @Column({ type: 'int' })
    ckoperationID: number

    @Column({ type: 'int' })
    approveID: number

    @Column({ type: 'int' })
    officeID: number

    @Column({ type: "int", nullable: true })
    expenseStatusID: number

    @Column({ type: "nvarchar", length: 2000 })
    feedback: String

    @Column({ type: "nvarchar", length: 100 })
    savetemplate: String

    @Column()
    istemplate: boolean

    @Column()
    isEdit: boolean

    @Column()
    isOtherExpense: boolean

    @Column({ type: 'boolean' })
    isCustomer: boolean

    @Column({ type: 'boolean' })
    isShipper: boolean

    @Column({ type: 'boolean' })
    isClearance: boolean

    @Column({ type: 'boolean' })
    isSpecialtemp: boolean

    @Column({ type: 'boolean' })
    isCommodity: boolean

    @Column({ type: 'boolean' })
    isSaveZeronum: boolean

    @Column({
        type: 'double',
        nullable: true
    })
    numOfReject: number

    @Column({
        type: 'double',
        nullable: true
    })
    numOfExist: number

    @Column({
        type: 'double',
        nullable: true
    })
    amount: number

    @Column({ type: "varchar", length: 200 })
    memo: string

    @Column({ type: "varchar", length: 200 })
    containerSize: string

    @Column({ type: "varchar", length: 200 })
    consignee: string

    @Column({ type: "int", default: () => 1, nullable: true })
    isActive: number

    @OneToMany(type => ExpenseServiceOperation, expensetemplate => expensetemplate.expense)
    @JoinColumn()
    expensetemplate: ExpenseServiceOperation[]

    @ManyToOne(type => PreDefinedField)
    @JoinColumn({ name: "expenseStatusID" })
    expenseStatus: PreDefinedField

    //Using CKSNFile
    @ManyToOne(type => User)
    @JoinColumn({ name: "operationID" })
    operation: User

    //CKSNFile owner
    @ManyToOne(type => User)
    @JoinColumn({ name: "ckoperationID" })
    ckoperation: User

    @ManyToOne(type => User)
    @JoinColumn({ name: "approveID" })
    approveby: User

    @ManyToOne(type => Office)
    @JoinColumn({ name: "officeID" })
    officeops: Office

    @ManyToOne(type => Booking)
    @JoinColumn({ name: "bookingID" })
    booking: Booking

    @Column({
        type: 'text',
        nullable: true
    })
    lastmodify_by: string

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdDate: String;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    modify_date: String

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    submitDate: String;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    clearanceDate: String;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    approve_date: String;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    complete_date: String;

}