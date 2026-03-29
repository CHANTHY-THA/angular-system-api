import { PrimaryGeneratedColumn, Column, Entity, BaseEntity } from 'typeorm';

@Entity("tblPreDefinedField")
export class PreDefinedField extends BaseEntity {
    @PrimaryGeneratedColumn()
    ID: number

    @Column({ type: "varchar", length: 45, nullable: false })
    criterial: string

    @Column({ type: "varchar", length: 100, nullable: true })
    value: string

    @Column({ type: "text", nullable: true })
    valueKh: string

    @Column({ type: "text", nullable: true })
    description: string

    @Column({ type: "varchar", length: 100, nullable: true })
    type: string

    @Column({ nullable: true })
    code: number

    @Column({ nullable: true })
    typeCode: number

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createDate: Date

    @Column({ default: () => 1, nullable: true })
    status: number
}