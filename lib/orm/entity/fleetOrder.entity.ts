import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity("tblFleetOrder")
export class FleetOrder {
    @PrimaryGeneratedColumn()
    id: number

    @Column({ type: "text", nullable: false })
    order_id: string

    @Column({ type: 'bigint', nullable: false })
    chat_id: number

    @Column({ type: 'bigint', nullable: false })
    message_id: number

    @Column({ type: 'bigint' })
    user_id: number

    @Column({ type: "text" })
    username: string

    @Column({ type: "text" })
    status: string

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    created_at: Date;

    @Column({ type: "int", default: 1, nullable: true })
    isActive: number
}