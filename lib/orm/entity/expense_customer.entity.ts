import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Booking } from "./booking.entity";
import { Customer } from "./customer.entity";

@Entity({ name: "ExpenseCustomer" })
export class ExpenseCustomer {
    @PrimaryGeneratedColumn()
    ID: number;

    @Column({
        type: "text",
        nullable: true
    })
    name: String

    @Column({ type: 'int', nullable: true })
    customerID: number

    @Column({ type: 'int', nullable: true })
    bookingID: number

    @Column({
        type: "boolean",
        nullable: true
    })
    isExpense: boolean

    @Column({
        type: "boolean",
        nullable: true
    })
    isThc: boolean

    @Column({ type: "int", default: () => 1, nullable: true })
    isActive: number

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdDate: Date

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    modifyDate: Date

    @ManyToOne(type => Customer)
    @JoinColumn({ name: "customerID" })
    customer: Customer

    @ManyToOne(type => Booking)
    @JoinColumn({ name: "bookingID" })
    booking: Booking
}