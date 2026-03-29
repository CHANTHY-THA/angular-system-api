import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: "tblBankAccount" })
export class BankAccount {
    @PrimaryGeneratedColumn()
    ID: number;

    @Column({
        type: "text",
        nullable: true
    })
    beneficiary_name: String

    @Column({
        type: "text",
        nullable: true
    })
    acc_number: String

    @Column({
        type: "text",
        nullable: true
    })
    swift_code: String

    @Column({
        type: "text",
        nullable: true
    })
    bank_name: String

    @Column({
        type: "text",
        nullable: true
    })
    bank_address: String

    @Column({ type: "int", default: () => 1, nullable: true })
    isActive: number

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdDate: Date
}