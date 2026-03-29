import { Entity, PrimaryGeneratedColumn, Column, BaseEntity, OneToOne, OneToMany, JoinColumn, ManyToOne, ManyToMany, JoinTable } from 'typeorm';
import { Permission } from './group.permission';
import { Department } from './department';
import { Booking } from './booking.entity';
import { PreDefinedField } from './preDefinedField.entity';
import { Truck } from './truck.entity';
import { User } from './user';
import { MultipleDelivery } from './multipleDelivery.entity';
import { BusinessPartner } from './businesspartner';
import { ContainerCost } from './container_cost.entity';
import { ContainerDiesel } from './container_diesel.entity';

@Entity("tblContainer")
export class Container extends BaseEntity {
    @PrimaryGeneratedColumn()
    ID: number

    @Column({
        type: "text",
        nullable: true
    })
    containerNo: string

    @Column({
        type: "text",
        nullable: true
    })
    freightNo: string

    @Column({
        type: "text",
        nullable: true
    })
    containerSize: string

    @Column({
        type: "double",
        nullable: true
    })
    quantity: number

    @Column({
        type: "int",
        nullable: true,
        default: () => 80
    })
    containerStatusID: number

    @Column({
        type: "text",
        nullable: true
    })
    customerToReceive: string

    @Column({
        type: "text",
        nullable: true
    })
    customerReceiveContact: string

    @Column({
        type: "text",
        nullable: true
    })
    destination: string

    @Column({
        type: "text",
        nullable: true
    })
    pickUpFrom: string

    @Column({
        type: 'datetime',
        nullable: true
    })
    pickUpDate

    @Column({
        type: 'bigint',
        nullable: true
    })
    driverID: Number

    @Column({
        type: 'bigint',
        nullable: true
    })
    bizPartnerID: Number

    @Column({
        type: 'text',
        nullable: true
    })
    driverTel: string

    @Column({
        type: 'text',
        nullable: true
    })
    driverName: string

    @Column({
        type: 'text',
        nullable: true
    })
    trailerNo: string

    @Column({
        type: 'bigint',
        nullable: true
    })
    bookingID: Number

    @Column({
        type: "bigint",
        nullable: true
    })
    truckID: number

    @Column({
        type: "bigint",
        nullable: true
    })
    costID: number

    @Column({
        type: "text",
        nullable: true
    })
    extraDeliveryFee: string

    @Column({
        type: 'datetime',
        nullable: true
    })
    deliveryDate

    @Column({
        type: 'datetime',
        nullable: true
    })
    etaborderDate

    @Column({
        type: 'datetime',
        nullable: true
    })
    clearanceDate

    @Column({
        type: "varchar",
        length: 100,
        nullable: true
    })
    dlv: string

    @Column({
        type: "varchar",
        length: 100,
        nullable: true
    })
    emptyDepo: string

    @Column({
        type: "varchar",
        length: 100,
        nullable: true
    })
    ladenDepo: string

    @Column({
        type: 'datetime',
        nullable: true
    })
    emptyReturn: Date

    @Column({
        type: 'datetime',
        nullable: true
    })
    emptyNotifyAgent: Date

    @Column({
        type: 'datetime',
        nullable: true
    })
    agentPickUpEmpty: Date

    @Column({
        type: 'date',
        nullable: true
    })
    demDue: Date

    @Column({
        type: 'datetime',
        nullable: true
    })
    detDue: Date

    @Column({
        type: 'double',
        nullable: true
    })
    gw: Number

    @Column({
        type: 'bigint',
        nullable: true
    })
    gwUnitTypeID: Number

    @Column({
        type: 'double',
        nullable: true
    })
    cbm: Number

    @Column({
        type: 'bigint',
        nullable: true
    })
    cbmUnitTypeID: Number

    @Column({
        type: 'double',
        nullable: true
    })
    quantityUnitTypeID: Number

    @Column({
        type: 'text',
        nullable: true
    })
    plateNumber: string

    @Column({
        type: 'text',
        nullable: true
    })
    brand: string

    @Column({
        type: 'text',
        nullable: true
    })
    model: string

    @Column('bool')
    truckHandle: boolean

    @ManyToOne(type => PreDefinedField)
    @JoinColumn({ name: "containerStatusID" })
    containerStatus: PreDefinedField

    @ManyToOne(type => Truck, { cascade: false })
    @JoinColumn({ name: "truckID" })
    truck: Truck

    @ManyToOne(type => User, { cascade: false })
    @JoinColumn({ name: "driverID" })
    driver: User

    @ManyToOne(type => BusinessPartner, { cascade: false })
    @JoinColumn({ name: "bizPartnerID" })
    bizpartner: BusinessPartner

    @Column({ default: () => 1, nullable: true })
    isActive: number

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    created: Date

    @ManyToOne(type => Booking, booking => booking.container)
    @JoinColumn({ name: "bookingID" })
    booking: Booking

    @ManyToOne(type => PreDefinedField)
    @JoinColumn({ name: "cbmUnitTypeID" })
    cbmUnitType: PreDefinedField

    @ManyToOne(type => PreDefinedField)
    @JoinColumn({ name: "gwUnitTypeID" })
    gwUnitType: PreDefinedField

    @ManyToOne(type => PreDefinedField)
    @JoinColumn({ name: "quantityUnitTypeID" })
    quantityUnitType: PreDefinedField

    @OneToMany(type => MultipleDelivery, multiDelivery => multiDelivery.container)
    @JoinColumn()
    multiDelivery: MultipleDelivery[]

    @Column({
        type: 'int',
        nullable: true
    })
    modify_by: number

    @Column({
        type: 'text',
        nullable: true
    })
    modify_date: string

    @Column({
        type: 'double',
        nullable: true
    })
    pickUpLatitude: number

    @Column({
        type: 'double',
        nullable: true
    })
    pickUpLongitude: number

    @ManyToOne(type => User)
    @JoinColumn({ name: "modify_by" })
    modify_by_user: User

    @OneToOne(type => ContainerCost, cost => cost.container)
    @JoinColumn({ name: 'costID' })
    cost: ContainerCost

    @OneToMany(type => ContainerDiesel, diesel => diesel.container)
    @JoinColumn()
    diesel: ContainerDiesel[]
}