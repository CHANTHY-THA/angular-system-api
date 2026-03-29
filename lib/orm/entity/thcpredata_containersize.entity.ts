import { Entity, PrimaryGeneratedColumn, Column, BaseEntity, JoinColumn, ManyToOne } from 'typeorm';
import { ThcPredataCarrier } from './thcpredata.entity';
import { PreDefinedField } from './preDefinedField.entity';

@Entity("tblThcPredataContainerSize")
export class ThcPredataContainerSize extends BaseEntity {
    @PrimaryGeneratedColumn()
    ID: number

    @Column({ type: 'int' })
    carrDepoID: number

    @Column({ type: 'int' })
    conSizeID: number

    @Column({ type: 'double', nullable: true })
    amount: Number

    @ManyToOne(type => PreDefinedField)
    @JoinColumn({ name: "conSizeID" })
    containerSize: PreDefinedField

    @ManyToOne(type => ThcPredataCarrier, thcPredataDepo => thcPredataDepo.thcPredataDepositSize)
    @JoinColumn({ name: "carrDepoID" })
    thcPredataDepo: ThcPredataCarrier

    @Column({ type: "int", default: () => 1, nullable: true })
    isActive: number

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdDate: String;

}