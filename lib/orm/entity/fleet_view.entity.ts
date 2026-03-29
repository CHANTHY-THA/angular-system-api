import { Entity, PrimaryGeneratedColumn, Column, BaseEntity, JoinColumn, ManyToOne, ManyToMany, JoinTable, OneToMany } from 'typeorm';
import { User } from './user';
import { Page } from './page.entity';
import { FleetViewGroup } from './fleet_view_group.entity';

@Entity("tblFleetView")
export class FleetView extends BaseEntity {
    @PrimaryGeneratedColumn()
    ID: number

    @Column({ type: 'int', nullable: true })
    userID: number

    @Column({ type: 'int', nullable: true })
    pageID: number

    @Column({ default: () => 1, nullable: true })
    status: number

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    created: Date

    // @ManyToMany(type => FleetViewGroup, { cascade: true })
    // @JoinTable({ name: "tblFleetViewGroup" })
    // fleetGroup: FleetViewGroup[];

    @OneToMany(type => FleetViewGroup, fleetGroup => fleetGroup.fleetView)
    @JoinColumn()
    fleetGroup: FleetViewGroup[]

    @ManyToOne(type => User)
    @JoinColumn({ name: "userID" })
    user: User;

    @ManyToOne(type => Page)
    @JoinColumn({ name: "pageID" })
    page: Page;
}