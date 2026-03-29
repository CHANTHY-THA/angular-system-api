import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Booking } from './booking.entity';
import { Customer } from './customer.entity';

@Entity({ name: "tblSubCustomer" })
export class SubCustomer {

   @PrimaryGeneratedColumn()
   ID: number;

   @Column({ type: "bigint", nullable: true })
   customerID: number;

   @Column({ type: "bigint", nullable: true })
   customerTypeID: number;

   @Column({ type: "bigint", nullable: true })
   bookingID: number;

   @ManyToOne(type => Booking, booking => booking.subCustomer)
   booking: Booking

   @ManyToOne(type=>Customer)
   @JoinColumn({name:"customerID"})
   subcustom:Customer

   @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
   createDate: String;

   @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
   modify_date: string

   @Column({ type: "int", default: () => 1, nullable: true })
   isActive: number

}