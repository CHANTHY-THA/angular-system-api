import { Entity, PrimaryGeneratedColumn, Column, BaseEntity, JoinColumn, ManyToOne } from 'typeorm';
import { Billing } from './billing.entity';
import { Booking } from './booking.entity';

@Entity("tblBillingSubBooking")
export class BillingSubBooking extends BaseEntity {
    @PrimaryGeneratedColumn()
    ID: number

    @Column({
        type: 'bigint',
        nullable: true
    })
    billingID: Number

    @Column({
        type: 'bigint',
        nullable: true
    })
    bookingID: Number

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdDate: Date

    @Column({ default: () => 1, nullable: true })
    isActive: number

    @ManyToOne(type => Billing, billing => billing.subBooking)
    @JoinColumn({ name: "billingID" })
    billing: Billing

    @ManyToOne(type => Booking)
    @JoinColumn({ name: "bookingID" })
    billing_SubBooking: Booking

}