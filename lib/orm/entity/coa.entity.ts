import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: "Chart_of_Account" })
export class Coa {
    @PrimaryGeneratedColumn()
    ID: number;

    @Column({
        type: "text",
        nullable: true
    })
    Coa_code: string

    @Column({
        type: "text",
        nullable: true
    })
    Coa_name: string

    @Column({
        type: "text",
        nullable: true
    })
    Coa_name_import_pro: string

    @Column({
        type: "text",
        nullable: true
    })
    Description: string

    @Column({
        type: "text",
        nullable: true
    })
    Type: string

    @Column({
        type: "int",
        nullable: true
    })
    isActive: number

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdDate: Date
}