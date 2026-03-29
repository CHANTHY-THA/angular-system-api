import { Entity, PrimaryGeneratedColumn, Column, BaseEntity, OneToOne, OneToMany, JoinColumn, ManyToOne } from 'typeorm';
import { Coa } from './coa.entity';

@Entity("ServiceOperations")
export class Service_Operation extends BaseEntity {
    @PrimaryGeneratedColumn()
    ID: number

    @Column({ type: "bigint" })
    coaID: number

    @Column("text")
    Kh_name: String;

    @Column("text")
    En_name: String;

    @Column({
        type: 'double',
        nullable: true
    })
    Cost: number

    @Column({
        type: "text",
        nullable: true
    })
    Type: String

    @Column({
        type: "text",
        nullable: true
    })
    Description: String

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdDate: String;

    @Column({type:"int",default:()=>1,nullable:true})
    isActive:number

    @ManyToOne(type => Coa)
    @JoinColumn({ name: "coaID" })
    coa: Coa

}