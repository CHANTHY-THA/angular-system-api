import { Entity, PrimaryGeneratedColumn, Column, BaseEntity, OneToMany, JoinColumn, ManyToOne } from 'typeorm';
import { Booking } from './booking.entity';
import { PreDefinedField } from './preDefinedField.entity';
import { User } from './user';
import { ThcRequestCarrier } from './thcrequest_carrier.entity';
import { FileUploadModel } from './file_upload.entity';

@Entity("tblThcRequestExpense")
export class ThcRequestExpense extends BaseEntity {
    @PrimaryGeneratedColumn()
    ID: number

    @Column({ type: 'int', nullable: true })
    bookingID: number

    @Column({ type: "nvarchar", length: 100, unique: true })
    CKSNFile: String

    @Column({ type: 'int' })
    operationID: number

    @Column({ type: 'int' })
    approveID: number

    @Column({ type: "int", nullable: true })
    thcStatusID: number

    @Column({ type: "text", nullable: true })
    serviceID: String

    @Column({ type: "nvarchar", length: 2000 })
    remark: String

    @Column({ type: "nvarchar", length: 100 })
    title: String

    @Column({ type: "varchar" })
    memo: string

    @Column({ type: "varchar" })
    conNumber: string

    @Column({
        type: 'double',
    })
    totalamount: number

    @Column({
        type: 'double',
        nullable: true
    })
    numOfExist: number

    @Column('bool')
    isLinkPaymentVoucher: boolean

    @Column()
    isEdit: boolean

    @Column({ type: "int", default: () => 1, nullable: true })
    isActive: number

    @OneToMany(type => ThcRequestCarrier, thcRequestcarrier => thcRequestcarrier.thcexpense)
    @JoinColumn()
    thcRequestcarrier: ThcRequestCarrier[]

    @ManyToOne(type => PreDefinedField)
    @JoinColumn({ name: "thcStatusID" })
    thcStatus: PreDefinedField

    @ManyToOne(type => User)
    @JoinColumn({ name: "operationID" })
    user: User

    @ManyToOne(type => User)
    @JoinColumn({ name: "approveID" })
    approveby: User

    @ManyToOne(type => Booking)
    @JoinColumn({ name: "bookingID" })
    booking: Booking

    @Column({
        type: 'text',
        nullable: true
    })
    lastmodify_by: string

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    datRequest: String;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdDate: String;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    modifyDate: String

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    approveDate: String;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    completeDate: String;

    @ManyToOne(type => Booking, bookingRequest => bookingRequest.carrierTHC)
    @JoinColumn({ name: "bookingID" })
    bookingRequest: Booking

    @OneToMany(type => FileUploadModel, fileUpload => fileUpload.thcRequest)
    @JoinColumn()
    fileUpload: FileUploadModel[]


}