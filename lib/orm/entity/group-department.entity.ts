import { Entity, PrimaryGeneratedColumn, Column, BaseEntity, JoinColumn, ManyToOne } from 'typeorm';
import { Department } from './department';
import { Group } from './group.entity';

@Entity("tblGroupDepartment")
export class GroupDepartment extends BaseEntity {
    @PrimaryGeneratedColumn()
    ID: number

    @Column({ type: "int" })
    groupID: number

    @Column({ type: "int" })
    departmentID: number

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    created: Date

    @ManyToOne(type => Department)
    @JoinColumn({ name: "departmentID" })
    department: Department

    @ManyToOne(type => Group, group => group.groupDepartment)
    @JoinColumn({ name: "groupID" })
    group: Group
}