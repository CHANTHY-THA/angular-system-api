import { Entity, PrimaryGeneratedColumn, Column, BaseEntity, OneToMany, JoinColumn, ManyToOne } from 'typeorm';
import { User } from './user';
import { Booking } from './booking.entity';
import { BillingRateService } from './billing_rate_servic.entity';
import { PreDefinedField } from './preDefinedField.entity';
import { BankAccount } from './bank_account';
import { Customer } from './customer.entity';
import { BillingSubBooking } from './billing_sub_booking.entity';

@Entity("tblBilling")
export class Billing extends BaseEntity {
    @PrimaryGeneratedColumn()
    ID: number

    @Column({ type: 'int', nullable: true })
    bookingID: number

    @Column({ type: 'int', nullable: true })
    customerID: number

    @Column({ type: "nvarchar", length: 100, unique: true })
    CKSNFile: String

    @Column({ type: "nvarchar", length: 100, unique: true })
    invoiceNumber: string

    @Column({ type: 'int' })
    operationID: number // user

    @Column({ type: 'int' })
    bkUserID: number //booking user

    @Column({ type: 'int' })
    approveID: number

    @Column({ type: 'int' })
    completeID: number

    @Column({ type: "int", nullable: true })
    billingStatusID: number

    @Column({ type: "int", nullable: true })
    billingTypeID: number

    @Column({ type: "int", nullable: true })
    bankAccountID: number

    @Column({ type: "int", nullable: true })
    formatTypeID: number

    @Column({ type: "nvarchar", length: 2000 })
    remark: String

    @Column({ type: "nvarchar", length: 2000 })
    jobNumber: String

    @Column({ type: "nvarchar", length: 2000 })
    incNumber: String

    @Column({ type: 'double', nullable: true })
    totalAmount: number

    @Column({ type: 'double', nullable: true })
    grandTotal: number

    @Column({ type: 'double', nullable: true })
    vat: number

    @Column({ type: 'double', nullable: true })
    exchangeRate: number

    @Column({ type: 'double', nullable: true })
    deposit: number

    @Column({ type: 'double', nullable: true })
    quotNo: number

    @Column({ type: 'text', nullable: true })
    memo: string

    @Column('bool')
    isLogo: boolean

    @Column('bool')
    isHeader: boolean

    @Column('bool')
    isFooter: boolean

    @Column('bool')
    isConsignee: boolean

    @Column('bool')
    isRemark: boolean

    @Column('bool')
    isBankAccount: boolean

    @Column('bool')
    isNotDeclaration: boolean

    @Column('bool')
    isStamp: boolean

    @Column('bool')
    isRequestReject: boolean

    @Column({ type: 'text', nullable: true })
    customerName: string

    @Column({ type: 'text', nullable: true })
    title: string

    @Column({ type: 'text', nullable: true })
    attention: string

    @Column({ type: 'text', nullable: true })
    telephone: string

    @Column({ type: 'text', nullable: true })
    email: string

    @Column({ type: 'text', nullable: true })
    vatNo: string

    @Column({ type: 'text', nullable: true })
    container: string

    @Column({ type: 'text', nullable: true })
    containerSize: string

    @Column({ type: 'double', nullable: true })
    exchangeRate_remark: number

    @Column({ type: 'double', nullable: true })
    total_remark: number

    @Column({ type: 'double', nullable: true })
    balance_remark: number

    @Column({ type: 'double', nullable: true })
    tax_paid_remark: number

    @Column({ type: 'double', nullable: true })
    numOfReject: number

    @Column({ type: 'double', nullable: true })
    completedNumber: number

    @Column({ type: 'text', nullable: true })
    remarkType: string

    @Column({ type: 'text', nullable: true })
    reference: string

    @Column({ type: 'text', nullable: true })
    lastmodify_by: string

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdDate: String;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    invoice_date: String;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    modify_date: String

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    submitDate: String;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    billing_date: String;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    due_date: String;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    approve_date: String;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    complete_date: String;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    clearance_date: String;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    delivery_date: String;

    @Column({ type: "int", default: () => 1, nullable: true })
    isActive: number

    @ManyToOne(type => User)
    @JoinColumn({ name: "operationID" })
    operation: User

    @ManyToOne(type => User)
    @JoinColumn({ name: "bkUserID" })
    bkUser: User

    @ManyToOne(type => User)
    @JoinColumn({ name: "approveID" })
    approveby: User

    @ManyToOne(type => Booking)
    @JoinColumn({ name: "bookingID" })
    booking: Booking

    @ManyToOne(type => Customer)
    @JoinColumn({ name: "customerID" })
    billingTo: Customer

    @OneToMany(type => BillingRateService, rateService => rateService.billing)
    @JoinColumn()
    rateService: BillingRateService[]

    @OneToMany(type => BillingSubBooking, subBooking => subBooking.billing)
    @JoinColumn()
    subBooking: BillingSubBooking[]

    @ManyToOne(type => PreDefinedField)
    @JoinColumn({ name: "billingStatusID" })
    billingStatus: PreDefinedField

    @ManyToOne(type => PreDefinedField)
    @JoinColumn({ name: "billingTypeID" })
    billingType: PreDefinedField

    @ManyToOne(type => BankAccount)
    @JoinColumn({ name: "bankAccountID" })
    bankAccount: BankAccount

    @ManyToOne(type => Booking, bookingRequest => bookingRequest.billing)
    @JoinColumn({ name: "bookingID" })
    bookingRequest: Booking

    @ManyToOne(type => PreDefinedField)
    @JoinColumn({ name: "formatTypeID" })
    formatType: PreDefinedField
}