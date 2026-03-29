// import { Entity, PrimaryGeneratedColumn, Column, BaseEntity, OneToOne, OneToMany, JoinColumn, ManyToOne } from 'typeorm';
// import { Office } from './office.entity';
// import { Service_Operation } from './service_operation.entity';

// @Entity("Expense_Template")
// export class ExpTempOffice extends BaseEntity {
//     @PrimaryGeneratedColumn()
//     ID : number

//     @Column({type:"bigint",
//         nullable:false
//     })
//     officeID:number

//     @Column({type:"bigint",
//         nullable:false
//     })
//     exptempID:number

//     @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP'})
//     createdDate:Date

//     @Column({default:()=>1,nullable:true})
//     isActive:number

//     @ManyToOne(type=>Office)
//     @JoinColumn({name:"officeID"})
//     sop:Office
    
//     @ManyToOne(type=>Service_Operation)
//     @JoinColumn({name:"expenseopsID"})
//     exptemp:Service_Operation
    
// }