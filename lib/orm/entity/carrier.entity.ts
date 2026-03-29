import { Entity, Column, JoinColumn, ManyToOne } from "typeorm";
import { PrimaryGeneratedColumn } from 'typeorm';
import { PreDefinedField } from "./preDefinedField.entity";

@Entity({ name: "tblCarrier" })
export class Carrier {
    @PrimaryGeneratedColumn()
    ID: number;

    @Column({ type: 'int', nullable: true })
    typeID: number;

    @Column("text")
    company: string;

    @Column("text")
    name: string;

    @Column("text")
    position: string;

    @Column({
        type: "text",
        nullable: false
    })
    email: string;

    @Column({
        type: "text",
        nullable: true
    })
    handPhone: string;

    @Column({
        type: "text",
        nullable: false
    })
    telephone: string;

    @Column({
        type: "text",
        nullable: false
    })
    fax: string;

    @Column({
        type: "text",
        nullable: true
    })
    address: string;

    @Column({
        type: "text",
        nullable: true
    })
    website: string;

    @Column({
        type: "text",
        nullable: true
    })
    description: string;

    @Column({ type: "text", nullable: true })
    iata: string;

    @Column({ type: "text", nullable: true })
    code: string;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    created: Date

    @Column({ default: () => 1, nullable: true })
    status: number

    @ManyToOne(type => PreDefinedField)
    @JoinColumn({ name: "typeID" })
    type: PreDefinedField
}