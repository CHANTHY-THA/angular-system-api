import { BaseEntity, Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { ExpenseTemplateEntity } from "./expensetemplate.entity";
import { ExpenseOperation } from "./expense_operation.entity";
import { Office } from "./office.entity";

@Entity("ExpTempOffice")
export class ExpenseTemplate extends BaseEntity {

    @PrimaryGeneratedColumn()
    ID: number

    @Column({
        type: 'bigint',
        nullable: true
    })
    exptempID: number

    @Column({
        type: 'bigint',
        nullable: true
    })
    officeID: number

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdDate: String;

    @Column({ type: "int", default: () => 1, nullable: true })
    isActive: number

    @ManyToOne(type => ExpenseTemplateEntity)
    @JoinColumn({ name: "exptempID" })
    template: ExpenseTemplateEntity

    @ManyToOne(type => Office)
    @JoinColumn({ name: "officeID" })
    office: Office



}