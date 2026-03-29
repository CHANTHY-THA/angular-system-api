import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { PreDefinedField } from "./preDefinedField.entity";

@Entity({ name: "tblDieselLocation" })
export class DieselLocation {
    @PrimaryGeneratedColumn()
    ID: number;

    @Column({ type: "int", nullable: true })
    borderID: number

    @Column({ type: "text", nullable: true })
    location: string

    @Column({ type: 'double', nullable: true })
    litter: number

    @Column({ type: "text", nullable: true })
    modify_by: string

    @Column({ type: "int", nullable: true })
    isActive: boolean

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdDate: Date

    @ManyToOne(type => PreDefinedField)
    @JoinColumn({ name: "borderID" })
    border: PreDefinedField
}