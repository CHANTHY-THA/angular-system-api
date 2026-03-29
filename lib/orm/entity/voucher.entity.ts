import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn, OneToMany, Unique } from 'typeorm';
import { Carrier } from './carrier.entity';
import { User } from './user';
import { VoucherServiceItem } from './voucher-service-item.entity';
import { VoucherPaymentTo } from './voucher-payment-to.entity';
import { PreDefinedField } from './preDefinedField.entity';

@Entity("tblVoucher")
@Unique(['voucherNo'])
export class Voucher {
    @PrimaryGeneratedColumn()
    ID: number;

    @Column({ type: "int" })
    voucherTypeID: number;

    @Column({ type: "int" })
    userID: number;

    @Column({ type: "int" })
    paymentToID: number;

    @Column({ type: "int" })
    voucherStatusID: number;

    @Column({ type: "text" })
    voucherNo: string;

    @Column({ type: "text", nullable: true })
    VoucherRef?: string;

    @Column({ type: "varchar", length: 255, nullable: true })
    remark?: string;

    @Column({ type: "double" })
    amount_dr_total: number;

    @Column({ type: "double" })
    amount_cr_total: number;

    @Column('bool')
    isLogo: boolean

    @Column({ type: "text" })
    modified_by: string

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    modified_at: Date;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    voucher_date: Date;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    completed_at: Date;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    created_at: Date;

    @Column({ type: "int", default: 1 })
    isActive: boolean;

    // ===========================
    // Relations
    // ===========================
    @ManyToOne(() => User, user => user.ID)
    @JoinColumn({ name: "userID" })
    user: User;

    @ManyToOne(() => Carrier, carrier => carrier.ID)
    @JoinColumn({ name: "paymentToID" })
    paymentTo: Carrier;

    @ManyToOne(() => PreDefinedField, field => field.ID)
    @JoinColumn({ name: "voucherTypeID" })
    voucherType: PreDefinedField;

    @ManyToOne(() => PreDefinedField, field => field.ID)
    @JoinColumn({ name: "voucherStatusID" })
    voucherStatus: PreDefinedField;

    @OneToMany(() => VoucherServiceItem, serviceItem => serviceItem.voucher, { cascade: true })
    voucherService: VoucherServiceItem[];

    @OneToMany(() => VoucherPaymentTo, pt => pt.voucher)
    paymentToList: VoucherPaymentTo[];

}