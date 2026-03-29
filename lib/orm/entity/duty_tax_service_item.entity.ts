import { BaseEntity, Column, Entity, JoinColumn, ManyToOne, PrimaryColumn, PrimaryGeneratedColumn } from "typeorm";
import { DutyTaxItem } from "./duty_tax_item.entity";
import { DutyTax } from "./duty_tax.entity";

@Entity("tblDutyTaxService")
export class DutyTaxServiceItem extends BaseEntity {
    @PrimaryGeneratedColumn()
    ID: number

    @Column({ type: 'int', nullable: false })
    serviceID: number

    @Column({ type: 'int', nullable: true })
    dutyTaxID: number

    @Column({ type: 'double', nullable: true })
    amountKH: number

    @Column({type: "text", nullable: true})
    fileNumber: string

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdDate: Date

    @Column({ default: () => true, nullable: true })
    isActive: boolean

    @ManyToOne(type => DutyTax, dutyTax => dutyTax.dutyTaxService)
    @JoinColumn({ name: "dutyTaxID" })
    dutyTax: DutyTax

    @ManyToOne(type => DutyTaxItem)
    @JoinColumn({ name: "serviceID" })
    serviceItem: DutyTaxItem
}