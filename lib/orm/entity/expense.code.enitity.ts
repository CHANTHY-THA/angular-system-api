import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity({name:"tblExpenseCode"})
export class ExpenseCode{
    @PrimaryGeneratedColumn()
    ID:number
 
    @Column({
        type:'text'
    })
    value:String

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP'})
    createDate:String;

   @Column({type:"int",default:()=>1,nullable:true})
   isActive:number
}