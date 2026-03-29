import { Entity, PrimaryGeneratedColumn, Column, BaseEntity, OneToOne, OneToMany, JoinColumn, ManyToOne } from 'typeorm';
import { User } from './user';
import { Booking } from './booking.entity';

@Entity("tblBillingDeposit")
export class BillingDeposit extends BaseEntity {
    @PrimaryGeneratedColumn()
    ID: number

    @Column({ type: "bigint" })
    bookingID: number

    @Column({ type: "varchar", length: 100 })
    CKSNFile: String

    @Column({
        type: 'double',
        nullable: true
    })
    amount: number

    @Column({
        type: "text",
        nullable: true
    })
    description: String

    @Column({
        type: "text",
        nullable: true
    })
    refNo: String
    @Column({
        type: "text",
        nullable: true
    })
    bankCoa: String
    @Column({
        type: "text",
        nullable: true
    })
    buyDutyTax: String

    @Column({
        type: "text",
        nullable: true
    })
    lastmodifyBy: String

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    receiveDate: String;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdDate: String;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    modifyDate: String;

    @Column({ type: "int", default: () => 1, nullable: true })
    isActive: number

    @ManyToOne(type => Booking)
    @JoinColumn({ name: "bookingID" })
    booking: Booking
}