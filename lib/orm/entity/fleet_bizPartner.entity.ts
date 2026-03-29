import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { PreDefinedField } from "./preDefinedField.entity";
import { Container } from "./container.entity";

@Entity({ name: "tblFleetBizPartner" })
export class FleetBizPartner {
    @PrimaryGeneratedColumn()
    ID: number

    @Column({ type: 'int', nullable: true })
    containerID: number

    @Column({ type: 'int', nullable: true })
    statusID: number

    @Column({ type: "text", nullable: false })
    containerNo: string

    @Column({ type: "text", nullable: false })
    CKSNFile: string

    @Column({ type: "text", nullable: false })
    plateNo: string

    @Column({ type: "text", nullable: false })
    driverTel: string

    @Column({ type: "text", nullable: false })
    driverName: string

    @Column({ type: "text", nullable: false })
    modify_by: string

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdDate: Date

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    modifyDate: Date

    @Column({ default: () => 1, nullable: true })
    isActive: number

    @ManyToOne(type => PreDefinedField)
    @JoinColumn({ name: "statusID" })
    status: PreDefinedField

    @ManyToOne(type => Container)
    @JoinColumn({ name: "containerID" })
    container: Container

    @Column({ type: "text", nullable: true })
    serviceID: string
}