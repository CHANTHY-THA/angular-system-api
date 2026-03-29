import { Entity, Column, JoinColumn, Unique } from "typeorm";
import { PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { BusinessPartner } from './businesspartner';

@Entity("tblTruck")
@Unique(["plateNo"])
export class Truck {
    @PrimaryGeneratedColumn()
    ID: number

    @Column({
        type: "nvarchar",
        length: 100,
        nullable: true
    })
    model: string

    @Column({
        type: "nvarchar",
        length: 100,
        nullable: true
    })
    weight: string

    @Column({
        type: "nvarchar",
        length: 20,
        nullable: true
    })
    plateNo: string

    @Column({
        type: "nvarchar",
        length: 20,
        nullable: true
    })
    assetOf: string

    @Column({ type: 'int', nullable: true, default: () => '0' })
    bizID: number

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    created: Date

    @Column({ default: () => 1, nullable: true })
    status: number

    @ManyToOne(type => BusinessPartner)
    @JoinColumn({ name: "bizID" })
    bizPartner: BusinessPartner
}