import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from "./user";

@Entity({ name: "tblNotification" })
export class Notification {
    @PrimaryGeneratedColumn()
    ID: number;

    @Column({ type: 'int', nullable: true })
    userID: number

    @Column({ type: 'int', nullable: true })
    referenceID: number

    @Column()
    message: string;

    @Column()
    module: string

    @ManyToOne(() => User, user => user.notifications)
    user: User;

    @Column({ default: false })
    isRead: boolean;

    @Column({ nullable: true })
    link: string;

    @CreateDateColumn()
    createdAt: Date;
}
