import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity("tblBillingCode")
export class BillingCode {
    @PrimaryGeneratedColumn()
    ID: number

    @Column({ type: 'text' })
    value: String

    @Column({ type: 'text' })
    back_up_value: String

    // pre-data config
     @Column({ type: 'bigint' })
     billingTypeID: Number

    @Column({
        type: "text"
    })
    description: String

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    current_invoice_date: Date;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createDate: String;

    @Column({ type: "int", default: () => 1, nullable: true })
    isActive: number
}