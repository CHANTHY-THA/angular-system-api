import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BillingRateService } from './billing_rate_servic.entity';
import { Container } from './container.entity';

@Entity("tblBillingServiceContainer")
export class BillingServiceContainer {

    @PrimaryGeneratedColumn()
    ID: number;

    @Column({ type: 'int', nullable: true })
    serviceID: number;

    @Column({ type: 'int', nullable: true })
    containerID: number;

    @Column({ type: 'int', default: 1, nullable: true })
    isActive: number;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdDate: Date;

    @ManyToOne(() => BillingRateService)
    @JoinColumn({ name: 'serviceID' })
    service: BillingRateService;

    @ManyToOne(() => Container)
    @JoinColumn({ name: 'containerID' })
    container: Container;
}
