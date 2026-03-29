import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity({ name: "tblPort" })
export class Port {
    @PrimaryGeneratedColumn()
    ID: number

    @Column({ type: 'text', nullable: true })
    country: string

    @Column({ type: 'text', nullable: true })
    port: string

    @Column({ type: 'text', nullable: true })
    code: string

    @Column({ type: 'text', nullable: true })
    latlong: string

    @Column({ type: 'text', nullable: true })
    telephone: string

    @Column({ type: 'text', nullable: true })
    web: string

    @Column({ type: 'int', default: () => 1, nullable: true })
    portType: number;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createDate: string;

    @Column({ type: "int", default: () => 1, nullable: true })
    isActive: number
}