import { Entity, PrimaryGeneratedColumn, Column, BaseEntity, JoinColumn, ManyToOne } from 'typeorm';
import { Coa } from './coa.entity';
import { PreDefinedField } from './preDefinedField.entity';

@Entity("tblBillingRate")
export class BillingRate extends BaseEntity {
    @PrimaryGeneratedColumn()
    ID: number

    @Column({ type: "bigint" })
    coaID: number

    @Column({ type: "bigint" })
    serviceModeID: number

    @Column({ type: "bigint" })
    serviceTypeID: number

    @Column("text")
    Kh_name: String;

    @Column("text")
    En_name: String;

    @Column({
        type: 'double',
        nullable: true
    })
    Cost: number

    @Column({
        type: "text",
        nullable: true
    })
    Description: String

    @Column({ type: 'text' })
    main_service: String

    @Column({ type: 'text' })
    modify_by: String

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    modify_date: String;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdDate: String;

    @Column({ type: "int", default: () => 1, nullable: true })
    isActive: number

    @ManyToOne(type => Coa)
    @JoinColumn({ name: "coaID" })
    coa: Coa

    @ManyToOne(type => PreDefinedField)
    @JoinColumn({ name: "serviceModeID" })
    serviceMode: PreDefinedField

    @ManyToOne(type => PreDefinedField)
    @JoinColumn({ name: "serviceTypeID" })
    serviceType: PreDefinedField

}