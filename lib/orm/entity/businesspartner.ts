import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { PrimaryGeneratedColumn } from 'typeorm';
import { PreDefinedField } from "./preDefinedField.entity";

@Entity({ name: "tblBusinessPartner" })
export class BusinessPartner {
    @PrimaryGeneratedColumn()
    ID: number;

    @Column({ type: 'int', nullable: true })
    businessTypeID: number;

    @Column({ type: "text", nullable: true })
    company: string;

    @Column({ type: "text", nullable: false })
    name: string;

    @Column({ type: "text", nullable: false })
    position: string;

    @Column({ type: "text", nullable: false })
    email: string;

    @Column({ type: "text", nullable: false })
    handPhone: string;

    @Column({ type: "text", nullable: false })
    telephone: string;

    @Column({ type: "text", nullable: false })
    fax: string;

    @Column({ type: "text", nullable: false })
    address: string;

    @Column({ type: "text", nullable: false })
    website: string;

    @Column({ type: "text", nullable: false })
    description: string;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    created: Date

    @Column({ default: () => 1, nullable: true })
    isActive: number

    @Column({ type: 'text', nullable: true })
    nationalIDCard: string;

    @Column({ type: 'text', nullable: true })
    bankNumber: number;

    @Column({ type: 'text', nullable: true })
    bankName: string;

    @Column({ type: 'text', nullable: false })
    userServiceID: string;

    @Column({ type: 'text', nullable: true })
    groupName: string;

    @Column({ type: 'text', nullable: true })
    groupChatID: string;

    @ManyToOne(type => PreDefinedField)
    @JoinColumn({ name: "businessTypeID" })
    businessType: PreDefinedField;
}