import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Carrier } from './carrier.entity';
import { Voucher } from './voucher.entity';

@Entity("tblVoucherPaymentTo")
export class VoucherPaymentTo {

    @PrimaryGeneratedColumn()
    ID: number;

    @Column({ type: 'int', nullable: true })
    voucherID: number;

    @Column({ type: 'int', nullable: true })
    carrierID: number;

    @Column({ type: 'int', default: 0, nullable: true })
    sortOrder: number;

    @ManyToOne(() => Voucher, voucher => voucher.paymentToList)
    @JoinColumn({ name: 'voucherID' })
    voucher: Voucher;

    @ManyToOne(() => Carrier)
    @JoinColumn({ name: 'carrierID' })
    carrier: Carrier;
}
