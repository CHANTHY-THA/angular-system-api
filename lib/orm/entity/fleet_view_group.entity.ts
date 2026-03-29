import { Entity, PrimaryGeneratedColumn, Column, BaseEntity, JoinColumn, ManyToOne } from 'typeorm';
import { FleetView } from './fleet_view.entity';

@Entity("tblFleetViewGroup")
export class FleetViewGroup extends BaseEntity {
    @PrimaryGeneratedColumn()
    ID: number

    @Column({ type: 'int', nullable: true })
    fleetViewID: number

    @Column({ type: "text", nullable: true })
    header: string

    @Column({ type: "boolean", nullable: true })
    isView: boolean

    @Column({ default: () => 1, nullable: true })
    status: number

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    created: Date

    @ManyToOne(type => FleetView)
    @JoinColumn({ name: "fleetViewID" })
    fleetView: FleetView
}