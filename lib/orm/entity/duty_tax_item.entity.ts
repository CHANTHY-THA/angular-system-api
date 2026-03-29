import { BaseEntity, Column, Entity, JoinColumn, ManyToOne, PrimaryColumn, PrimaryGeneratedColumn } from "typeorm";
import { Coa } from "./coa.entity";

@Entity("tblDutyTaxItem")
export class DutyTaxItem extends BaseEntity {
    @PrimaryGeneratedColumn()
    ID: number

    @Column({ type: "int" })
    coaID: number

    @Column("text")
    En_name: string;

    @Column("text")
    type: string;

    @Column({ type: 'double', nullable: true })
    cost: number

    @Column({ type: "text", nullable: true })
    description: string

    @Column({ type: 'text' })
    modify_by: string

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    created_date: Date;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    modify_date: Date;

    @Column({ type: "int", default: () => true, nullable: true })
    isActive: boolean

    @ManyToOne(type => Coa)
    @JoinColumn({ name: "coaID" })
    coa: Coa

}