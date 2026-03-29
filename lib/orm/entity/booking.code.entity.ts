import { Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn, ManyToMany, ManyToOne, OneToMany } from 'typeorm';

@Entity({name:"tblBookingCode"})
export class BookingCode{
    @PrimaryGeneratedColumn()
    ID:number
 
    @Column({type:'text'})
    value:string

    @Column({ type: 'text'})
    description: string

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP'})
    createDate:string;
    
    // predata config
    @Column({
        type:'bigint'
    })
    fileTypeID:Number

   @Column({type:"int",default:()=>1,nullable:true})
   isActive:number
}