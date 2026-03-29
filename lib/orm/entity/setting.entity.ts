import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: "tblSetting" })
export class Setting {
    @PrimaryGeneratedColumn()
    ID: number;

    @Column({ type: 'int', nullable: true })
    userID: number

    @Column({ type: 'int', nullable: true })
    pageID: number

    @Column('bool')
    isViewExpense: boolean

    @Column('bool')
    sidebar_mini: boolean

    @Column('bool')
    sidebar_image: boolean

    @Column("text")
    background_color: String;

    @Column("text")
    background_image: String;

    @Column("text")
    color: String;

    @Column({ type: "int", default: () => 1, nullable: true })
    isActive: number

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdDate: Date
}