import { Entity, PrimaryGeneratedColumn, Column, BaseEntity, OneToMany, JoinColumn, ManyToOne, ManyToMany, JoinTable } from 'typeorm';
import { Permission } from './group.permission';
import { Department } from './department';
import { GroupBorder } from './group_border.entity';
import { GroupDepartment } from './group-department.entity';

@Entity("tblGroup")
export class Group extends BaseEntity {
    @PrimaryGeneratedColumn()
    ID: number

    @Column({ type: "text", nullable: true })
    group: string

    @Column({ type: "text", nullable: true })
    modifyBy: string

    @Column({ default: () => 1, nullable: true })
    status: number

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    created: Date

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    modifyDate: Date

    @Column({ type: "boolean", default: false })
    isDisabled: boolean;

    @ManyToMany(type => Permission, { cascade: true })
    @JoinTable({ name: "tblGroupPermission" })
    groupPermission: Permission[]

    @Column({ type: "int" })
    departmentID: number

    @ManyToOne(type => Department)
    @JoinColumn({ name: "departmentID" })
    department: Department[]

    @Column({ type: "int" })
    borderID: number

    @ManyToOne(type => GroupBorder)
    @JoinColumn({ name: "borderID" })
    border: GroupBorder

    @OneToMany(type => GroupDepartment, groupDepartment => groupDepartment.group)
    @JoinColumn()
    groupDepartment: GroupDepartment[];
}