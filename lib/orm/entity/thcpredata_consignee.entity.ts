import { Entity, PrimaryGeneratedColumn, Column, BaseEntity, JoinColumn, ManyToOne } from 'typeorm';
import { ThcPredataCarrier } from './thcpredata.entity';
import { Customer } from './customer.entity';

@Entity("tblThcPredaConsignee")
export class ThcPredataConsignee extends BaseEntity {
    @PrimaryGeneratedColumn()
    ID: number

    @Column({ type: 'int' })
    carrDepoID: number

    @Column({ type: 'int' })
    consigneeID: number

    @ManyToOne(type => Customer)
    @JoinColumn({ name: "consigneeID" })
    consignee: Customer

    @ManyToOne(type => ThcPredataCarrier, thcPredata => thcPredata.thcPredataConsignee)
    @JoinColumn({ name: "carrDepoID" })
    thcPredata: ThcPredataCarrier

    @Column({ type: "int", default: () => 1, nullable: true })
    isActive: number

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdDate: String;

}