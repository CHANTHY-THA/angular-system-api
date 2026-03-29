import { Entity, PrimaryGeneratedColumn, Column, BaseEntity, JoinColumn, ManyToOne } from 'typeorm';
import { Coa } from './coa.entity';
import { Voucher } from './voucher.entity';
import { Booking } from './booking.entity';

@Entity("tblVoucherServiceItem")
export class VoucherServiceItem extends BaseEntity {
    @PrimaryGeneratedColumn()
    ID: number

    @Column({
        type: 'bigint',
        nullable: true
    })
    voucherID: Number

    @Column({
        type: 'bigint',
        nullable: true
    })
    coaID: number

    @Column({
        type: 'double',
        nullable: true
    })
    amount_dr: Number

    @Column({
        type: 'double',
        nullable: true
    })
    amount_cr: Number

    @Column({
        type: "text"
    })
    description: string

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    created_at: Date

    @Column({ default: () => 1, nullable: true })
    isActive: number

    @Column({ type: 'int', default: 0, nullable: true })
    sortOrder: number

    @Column({ type: 'bigint', nullable: true })
    bookingID: number

    @ManyToOne(type => Voucher, voucher => voucher.voucherService)
    @JoinColumn({ name: "voucherID" })
    voucher: Voucher

    @ManyToOne(type => Coa)
    @JoinColumn({ name: "coaID" })
    coa: Coa

    @ManyToOne(type => Booking)
    @JoinColumn({ name: "bookingID" })
    booking: Booking

}