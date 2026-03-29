import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Customer } from "./customer.entity";

@Entity({ name: "tblMandatoryCustomer" })
export class MandatoryCustomer {
    @PrimaryGeneratedColumn()
    ID: number;

    @Column({
        type: 'bigint',
        nullable: true
    })
    customerID: number

    @Column("text")
    name: string

    @Column("text")
    module: string

    @Column("text")
    description: string

    @Column("boolean")
    requiredItem: boolean

    @ManyToOne(type => Customer, customer => customer.mandatoryData)
    @JoinColumn({ name: "customerID" })
    customer: Customer

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createDate: string;

    @Column({ type: "int", default: () => 1, nullable: true })
    isActive: boolean
}