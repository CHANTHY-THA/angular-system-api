import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Container } from "./container.entity";
import { Booking } from "./booking.entity";
import { DieselLocation } from "./diesel_location.entity";
import { PreDefinedField } from "./preDefinedField.entity";

@Entity({ name: "tblContainerDiesel" })
export class ContainerDiesel {
    @PrimaryGeneratedColumn()
    ID: number;

    @Column({ type: 'int', nullable: true })
    containerID: number

    @Column({ type: 'int', nullable: true })
    bookingID: number

    @Column({ type: 'int', nullable: true })
    locationID: number

    @Column({ type: 'int', nullable: true })
    statusID: number

    @Column({ type: "nvarchar", length: 100 })
    CKSNFile: string

    @Column({ type: 'double', nullable: true })
    litter: number

    @Column({ type: 'double', nullable: true })
    extraLitter: number

    @Column({ type: 'double', nullable: true })
    unitPrice: number

    @Column({ type: "text", nullable: true })
    remark: string

    @Column({ type: "int", nullable: true })
    isActive: boolean

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdDate: Date

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    date: Date

    @ManyToOne(type => Container, container => container.diesel)
    @JoinColumn({ name: "containerID" })
    container: Container

    @ManyToOne(type => Booking)
    @JoinColumn({ name: "bookingID" })
    booking: Booking

    @ManyToOne(type => DieselLocation)
    @JoinColumn({ name: "locationID" })
    dieselLocation: DieselLocation

    @ManyToOne(type => PreDefinedField)
    @JoinColumn({ name: "statusID" })
    status: PreDefinedField
}