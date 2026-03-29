import { Entity, PrimaryGeneratedColumn, Column, BaseEntity, ManyToOne, JoinColumn } from 'typeorm';
import { GroupBorder } from './group_border.entity';
import { PreDefinedField } from './preDefinedField.entity';

@Entity("tblGroupBorderType")
export class GroupBorderType extends BaseEntity {
    @PrimaryGeneratedColumn()
    ID: number

    @Column("int")
    predataID: number;
    
    // @Column("int")
    // groupBorderID: number;

    @ManyToOne(type => PreDefinedField)
    @JoinColumn({ name: "predataID" })
    predata: PreDefinedField

    @Column({ default: () => 1, nullable: true })
    isActive: number

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    created: Date

    @ManyToOne(type => GroupBorder, groupBorder => groupBorder.borderType)
    groupBorder: GroupBorder
}