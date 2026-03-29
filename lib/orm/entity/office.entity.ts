import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({name: "Offices"})
export class Office {
    @PrimaryGeneratedColumn()
    ID:number;

    @Column({
        type: "text",
        nullable:true
    })
    Name: String

    @Column({
        type: "text",
        nullable:true
    })
    Telephone: String

    @Column({
        type: "text",
        nullable:true
    })
    Address: String

    @Column({
        type: "text",
        nullable:true
    })
    Description: String

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP'})
    createdDate: Date
}