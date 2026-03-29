import { PrimaryGeneratedColumn, Column, Entity, BaseEntity } from 'typeorm';

@Entity({ name: "tblDryport" })
export class Dryport extends BaseEntity {
    @PrimaryGeneratedColumn()
    ID: number

    @Column({
        type: "varchar",
        length: 100,
        nullable: false
    })
    khName: string

    @Column({
        type: "varchar",
        length: 100,
        nullable: true
    })
    engName: string

    @Column({
        type: "varchar",
        length: 100,
        nullable: true
    })
    description: string

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    created_date: Date

    @Column({ default: () => 1, nullable: true })
    isActive: number

}