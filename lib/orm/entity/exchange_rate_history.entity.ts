import { Entity, PrimaryGeneratedColumn, Column, BaseEntity } from 'typeorm';

@Entity("tblExchangeRateHistory")
export class ExchangeRateHistory extends BaseEntity {
    @PrimaryGeneratedColumn()
    ID: number

    @Column({ type: 'int' })
    exchangeID: number

    @Column({
        type: 'double',
        nullable: true
    })
    amount: number

    @Column({
        type: "text",
        nullable: true
    })
    description: String

    @Column({
        type: "text",
        nullable: true
    })
    modify_by: String

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdDate: String;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    modify_date: String

    @Column({ type: "int", default: () => true, nullable: true })
    isActive: boolean

}