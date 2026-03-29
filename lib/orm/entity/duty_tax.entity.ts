import { BaseEntity, Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { DutyTaxServiceItem } from "./duty_tax_service_item.entity";
import { User } from "./user";
import { Booking } from "./booking.entity";
import { PreDefinedField } from "./preDefinedField.entity";
import { Port } from "./port.entity";

@Entity("tblDutyTax")
export class DutyTax extends BaseEntity {
    @PrimaryGeneratedColumn()
    ID: number

    @Column({ type: 'int', nullable: false })
    bookingID: number

    @Column({ type: 'int', nullable: false })
    userID: number

    @Column({ type: 'int', nullable: true })
    approveID: number

    @Column({ type: 'int', nullable: false })
    dutyTaxStatusID: number

    @Column({ type: 'int', nullable: true })
    clearancePortID: number

    @Column({ type: 'varchar', nullable: true })
    title: string

    @Column({ type: 'varchar', nullable: true })
    CKSNFile: string

    @Column({ type: 'varchar', nullable: true })
    reimburseType: string

    @Column({ type: 'varchar', nullable: true })
    bankType: string

    @Column({ type: 'text', nullable: true })
    remark: string

    @Column({ type: 'double', nullable: true })
    KHRAmount: number

    @Column({ type: 'double', nullable: true })
    rateAmount: number

    @Column({ type: 'double', nullable: true })
    revision: number

    @Column({ type: 'text', nullable: true })
    modify_by: string

    @Column({ type: 'text', nullable: true })
    vatNo: string

    @Column({ default: () => true, nullable: true })
    isActive: boolean

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    request_date: Date;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    created_date: Date;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    modify_date: Date

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    submit_date: Date

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    approve_date: Date

    @OneToMany(type => DutyTaxServiceItem, dutyTaxService => dutyTaxService.dutyTax)
    @JoinColumn()
    dutyTaxService: DutyTaxServiceItem[]

    @ManyToOne(type => User)
    @JoinColumn({ name: "userID" })
    user: User

    @ManyToOne(type => User)
    @JoinColumn({ name: "approveID" })
    approveBy: User

    @ManyToOne(type => Booking)
    @JoinColumn({ name: "bookingID" })
    booking: Booking

    @ManyToOne(type => PreDefinedField)
    @JoinColumn({ name: "dutyTaxStatusID" })
    dutyTaxStatus: PreDefinedField

    @ManyToOne(type => Port)
    @JoinColumn({ name: "clearancePortID" })
    clearancePort: Port

    @ManyToOne(type => Booking, bookingRequest => bookingRequest.dutyTax)
    @JoinColumn({ name: "bookingID" })
    bookingRequest: Booking
}