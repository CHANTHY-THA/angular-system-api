import { Entity, PrimaryGeneratedColumn, Column, BaseEntity, OneToMany, JoinColumn, ManyToOne } from 'typeorm';
import { User } from './user';
import { ThcPredataConsignee } from './thcpredata_consignee.entity';
import { ThcPredataContainerSize } from './thcpredata_containersize.entity';
import { Carrier } from './carrier.entity';

@Entity("tblThcPredataDepositCarrier")
export class ThcPredataCarrier extends BaseEntity {
    @PrimaryGeneratedColumn()
    ID: number

    @Column({ type: 'int' })
    operationID: number

    @Column({ type: 'int' })
    carrierID: number

    @Column({ type: "nvarchar", length: 100 })
    carrierName: String

    @Column({ type: "int", default: () => 1, nullable: true })
    isActive: number

    @OneToMany(type => ThcPredataConsignee, thcPredataConsignee => thcPredataConsignee.thcPredata)
    @JoinColumn()
    thcPredataConsignee: ThcPredataConsignee[]

    @OneToMany(type => ThcPredataContainerSize, thcPredataDepositSize => thcPredataDepositSize.thcPredataDepo)
    @JoinColumn()
    thcPredataDepositSize: ThcPredataContainerSize[]

    @ManyToOne(type => User)
    @JoinColumn({ name: "operationID" })
    user: User

    @ManyToOne(type => Carrier)
    @JoinColumn({ name: "carrierID" })
    carrier: Carrier

    @Column({ type: 'text', nullable: true })
    lastmodify_by: string

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdDate: String;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    modifyDate: String


}