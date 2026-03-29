import { Entity, PrimaryGeneratedColumn, Column, BaseEntity, OneToOne, OneToMany, JoinColumn, ManyToOne } from 'typeorm';
import { Group } from './group.entity';
import { Office } from './office.entity';
import { PreDefinedField } from './preDefinedField.entity';
import { Booking } from './booking.entity';
import { ExpenseOperation } from './expense_operation.entity';
import { ThcRequestExpense } from './thcrequest_expense.entity';
import { Billing } from './billing.entity';
import { DutyTax } from './duty_tax.entity';
import { Notification } from './notification.entity';
import { ContainerCost } from './container_cost.entity';
import { Voucher } from './voucher.entity';

@Entity("tblUser")
export class User extends BaseEntity {
    @PrimaryGeneratedColumn()
    ID: number

    @Column({
        type: "text",
        nullable: true
    })
    userName: String

    @Column({
        type: "text",
        nullable: true
    })
    password: String


    @Column({
        type: "text",
        nullable: true
    })
    userImage: String

    @Column({
        type: "text",
        nullable: false
    })
    firstName: String

    @Column({
        type: "varchar",
        length: 100,
        nullable: false
    })
    lastName: String

    @Column({
        type: "varchar",
        length: 45,
        nullable: false
    })
    gender: string


    @Column({ type: "date", nullable: false })
    dob: Date

    @Column({
        type: "varchar",
        length: 45,
        nullable: false
    })
    telephone1: String

    @Column({
        type: "varchar",
        length: 45,
        nullable: false
    })
    telephone2: String

    @Column({
        type: "varchar",
        length: 100,
        nullable: false
    })
    email: string

    @Column({
        type: "varchar",
        length: 100,
        nullable: false
    })
    nationalIDCard: string

    @Column({
        type: "varchar",
        length: 100,
        nullable: true
    })
    city: String

    @Column({
        type: "varchar",
        length: 100,
        nullable: false
    })
    province: String

    @Column({
        type: "varchar",
        length: 100,
        nullable: false
    })
    district: String

    @Column({
        type: "varchar",
        length: 45,
        nullable: false
    })
    commune: String

    @Column({
        type: "varchar",
        length: 45,
        nullable: false
    })
    village: String

    @Column({
        type: "varchar",
        length: 45,
        nullable: true
    })
    homeNo: String

    @Column({
        type: "varchar",
        length: 45,
        nullable: true
    })
    streetNo: String

    @Column({
        nullable: true
    })
    userType: number

    // @Column({
    //     type: "nvarchar",
    //     length: 2
    //    })
    //    lengthOfService:number

    @Column({
        type: "nvarchar",
        length: 100,
        nullable: true
    })
    organization: String

    @Column({
        type: "nvarchar",
        length: 100,
        nullable: true
    })
    credit_code: String

    @Column({
        type: "nvarchar",
        length: 100,
        nullable: true
    })
    signatureName: String

    @Column({ nullable: false })
    groupID: Number

    @Column({ nullable: false })
    officeID: Number

    @Column({ type: 'bigint', nullable: true })
    positionID: Number

    @Column({ type: "date", nullable: false })
    dateJoined: Date

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    created: Date

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    expirationDate: Date

    @Column('bool')
    neverExpiredPassword: boolean

    @Column({ default: () => 1, nullable: true })
    isActive: number

    @ManyToOne(type => Group)
    @JoinColumn({ name: "groupID" })
    group: Group

    @ManyToOne(type => PreDefinedField)
    @JoinColumn({ name: "positionID" })
    position: PreDefinedField

    @ManyToOne(type => Office)
    @JoinColumn({ name: "officeID" })
    office: Office

    @OneToMany(() => Booking, (booking) => booking.operation)
    booking: Booking[]

    @OneToMany(() => ExpenseOperation, (expense) => expense.operation)
    expense: ExpenseOperation[]

    @OneToMany(() => ThcRequestExpense, (thcrequest) => thcrequest.user)
    thcrequest: ThcRequestExpense[]

    @OneToMany(() => Notification, notification => notification.user)
    notifications: Notification[];

    @OneToMany(() => Billing, (billing) => billing.operation)
    billing: Billing[]

    @OneToMany(() => DutyTax, (dutyTax) => dutyTax.user)
    dutyTax: DutyTax[]

    @OneToMany(() => ContainerCost, (containerCost) => containerCost.user)
    containerCost: ContainerCost[];

    @OneToMany(() => Voucher, (paymentVoucher) => paymentVoucher.user)
    paymentVoucher: Voucher[];

}