import { Entity, PrimaryGeneratedColumn, Column, OneToMany, JoinColumn } from 'typeorm';
import { CustomerType } from './customer.type.entity';
import { MandatoryCustomer } from './mandatory_customer.entity';

@Entity({ name: "tblCustomer" })
export class Customer {

    @PrimaryGeneratedColumn()
    ID: number;

    @Column("text")
    name: string;

    @Column("text")
    nameKH: string;

    @Column()
    isCustomer: number

    @Column("text")
    contactName: string

    @Column({
        type: "nvarchar",
        length: 22,
        nullable: false
    })
    contactPhone: string

    @Column({
        type: "nvarchar",
        length: 45,
        nullable: true
    })
    VATNo: string

    @Column({
        type: "nvarchar",
        length: 45,
        nullable: true
    })
    VATNo2: string

    @Column({
        type: 'double',
        nullable: true
    })
    duration: number

    @Column({
        type: "nvarchar",
        length: 22,
        nullable: false
    })
    telephone1: string;

    @Column({
        type: "nvarchar",
        length: 22,
        nullable: false
    })
    telephone2: string;

    @Column({
        type: "nvarchar",
        length: 45,
        nullable: true
    })
    email1: string

    @Column({
        type: "nvarchar",
        length: 45,
        nullable: true
    })
    email2: string

    @Column({
        type: "text",
        nullable: true
    })
    webSite: string;

    @Column({
        type: "nvarchar",
        length: 45,
        nullable: true
    })
    city: string;

    @Column({
        type: "nvarchar",
        length: 60,
        nullable: false
    })
    country: string;

    @Column({
        type: "nvarchar",
        length: 100,
        nullable: false
    })
    countryCode: string;

    @Column({
        type: "text",
        nullable: false
    })
    address1: string;

    @Column({
        type: "text",
        nullable: false
    })
    address2: string;

    //    @Column({
    //     type: "nvarchar",
    //     length:30,   
    //     nullable:true
    //    })
    //    streetNo:string;

    //    @Column({
    //     type: "nvarchar",
    //     length:30,   
    //     nullable:true
    //    })
    //    homeNo:string;

    @Column({
        type: "text",
        nullable: true
    })
    modifyBy: string

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    modifyDate: string;

    @OneToMany(type => CustomerType, customerType => customerType.customer)
    customerType: CustomerType[]

    @OneToMany(type => MandatoryCustomer, mandatoryData => mandatoryData.customer)
    @JoinColumn()
    mandatoryData: MandatoryCustomer[]

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createDate: string;

    @Column({ type: "int", default: () => 1, nullable: true })
    isActive: number
}