import { Entity, PrimaryGeneratedColumn, Column, BaseEntity, JoinColumn, ManyToOne } from 'typeorm';
import { PreDefinedField } from './preDefinedField.entity';

@Entity("tblDepartment")
export class Department extends BaseEntity {
    @PrimaryGeneratedColumn()
    ID: number

    @Column({ type: 'int', nullable: true })
    departmentTypeID: number

    @Column({ type: "text", nullable: true })
    name: string

    @Column({ type: 'boolean', default: () => true })
    isActive: boolean

    @Column({ default: () => 1, nullable: true })
    status: number

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    created: Date

    @ManyToOne(type => PreDefinedField)
    @JoinColumn({ name: "departmentTypeID" })
    departmentType: PreDefinedField
}