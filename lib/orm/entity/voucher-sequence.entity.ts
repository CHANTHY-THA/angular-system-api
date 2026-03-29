import { Entity, PrimaryGeneratedColumn, Column, Unique } from 'typeorm';

@Entity('tblVoucherSequence')
@Unique(['type', 'year', 'month'])
export class VoucherSequence {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({ length: 10 })
    type: string; // PV, PVN, JV

    @Column()
    year: number; // 2025

    @Column()
    month: number; // 11

    @Column({ default: 0 })
    lastNumber: number; // current month number

    @Column({ default: 0 })
    backupLastNumber: number; // store last month number

    @Column({ type: "text" })
    description: string

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createDate: Date;

    @Column({ type: "int", default: () => 1, nullable: true })
    isActive: number
}