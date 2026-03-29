import {Entity, PrimaryGeneratedColumn, Column, BaseEntity, JoinColumn, ManyToOne} from "typeorm";
import { Page } from './page.entity';

// for page controller in front end you can get from tblPreData : criterial :PagePermission
@Entity("tblPermission")
export class Permission extends BaseEntity {
    @PrimaryGeneratedColumn()
    ID : number

    @Column({
        type:'int',
        nullable:true
    })
    pageID:number

    @Column()
    isView:boolean

    @Column()
    isDepartment:boolean

    @Column()
    isViewAll:boolean

    @Column()
    isAdd:boolean

    @Column()
    isDelete:boolean

    @Column()
    isUpdate:boolean

    @Column()
    isDraft:boolean

    @Column()
    isSubmit:boolean

    @Column()
    isVerify:boolean

    @Column()
    isApprove:boolean

    @Column()
    isComplete:boolean

    @Column({default:()=>1,nullable:true})
    status:number

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP'})
    created:Date

    @ManyToOne(type=>Page)
    @JoinColumn({name:"pageID"})
    page:Page
}