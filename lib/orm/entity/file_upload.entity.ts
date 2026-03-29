import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from "typeorm";
import { ThcRequestExpense } from "./thcrequest_expense.entity";

@Entity({ name: "tblFileUpload" })
export class FileUploadModel {
    @PrimaryGeneratedColumn()
    ID: number;

    @Column({ type: "nvarchar", nullable: true })
    serviceID: String;

    @Column({ type: "text", nullable: true })
    fileName: string;

    @Column({ type: "text", nullable: true })
    pathName: string;


    @Column({ type: "varchar", length: 50, nullable: true })
    size: string;

    @CreateDateColumn({ type: "timestamp" })
    created: Date;

    @ManyToOne(type => ThcRequestExpense, thcRequest => thcRequest.fileUpload)
    @JoinColumn({ name: "serviceID" })
    thcRequest: ThcRequestExpense
}
