import { Entity, PrimaryGeneratedColumn, Column, BaseEntity, OneToMany } from 'typeorm';
import { GroupBorderType } from './group_border.type.entity';

@Entity("tblGroupBorder")
export class GroupBorder extends BaseEntity {
    @PrimaryGeneratedColumn()
    ID: number

    @Column({ type: "text", nullable: true })
    name: string

    @Column({ default: () => 1, nullable: true })
    isActive: boolean

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    created: Date

    @OneToMany(type => GroupBorderType, borderType => borderType.groupBorder)
    borderType: GroupBorderType[]

}