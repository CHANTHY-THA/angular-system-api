import { Entity, PrimaryGeneratedColumn, Column, BaseEntity, JoinColumn, ManyToOne } from 'typeorm';
import { Coa } from './coa.entity';

@Entity("tblThcService")
export class ThcService extends BaseEntity {
    @PrimaryGeneratedColumn()
    ID: number

    @Column({ type: "bigint" })
    coaID: number

    @Column("text")
    serviceName: string;

    @Column({ type: 'double', nullable: true })
    cost: number

    @Column({ type: "text", nullable: true })
    description: string

    @Column({ type: 'text' })
    modify_by: string

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    modifyDate: Date;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdDate: Date;

    @Column({ type: "int", default: () => 1, nullable: true })
    isActive: number

    @ManyToOne(type => Coa)
    @JoinColumn({ name: "coaID" })
    coa: Coa
}