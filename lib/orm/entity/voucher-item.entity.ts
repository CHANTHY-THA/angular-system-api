import { Entity, Column, PrimaryGeneratedColumn, OneToMany, ManyToOne, JoinColumn } from 'typeorm';
import { Coa } from './coa.entity';


@Entity("tblVoucherItem")
export class VoucherItem {
    @PrimaryGeneratedColumn()
    ID: number;

    @Column({ type: "int" })
    coaID: number;

    @Column({ type: "text", unique: false })
    name: string;

    @Column({ type: "nvarchar", length: 255 })
    description: String;

    @Column({ type: "double" })
    amount: number;

    @Column({ type: "timestamp" })
    date: Date;

    @Column({ type: "int", default: 1, nullable: true })
    isActive: boolean;

    @ManyToOne(() => Coa, { nullable: true })
    @JoinColumn({ name: "coaID" })
    coa: Coa;
}