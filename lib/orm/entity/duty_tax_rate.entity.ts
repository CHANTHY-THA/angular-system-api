import { Entity, PrimaryGeneratedColumn, Column, BaseEntity, ManyToOne, JoinColumn } from 'typeorm';
import { PreDefinedField } from './preDefinedField.entity';

@Entity("tblDutyTaxRate")
export class DutyTaxRate extends BaseEntity {
    @PrimaryGeneratedColumn()
    ID: number

    @Column({ type: 'int', nullable: true })
    typeID: number

    @Column({ type: 'double', nullable: true })
    amount: number

    @Column({ type: "text", nullable: true })
    description: string

    @Column({ type: "text", nullable: true })
    modify_by: string

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdDate: string;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    modify_date: string

    @Column({ type: "int", default: () => true, nullable: true })
    isActive: boolean

    @ManyToOne(type => PreDefinedField)
    @JoinColumn({ name: "typeID" })
    rateType: PreDefinedField
}