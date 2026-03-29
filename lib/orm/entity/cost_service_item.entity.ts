import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { CostService } from "./container_cost_service.entity";

@Entity({ name: "tblCostServiceItem" })
export class CostServiceItem {
  @PrimaryGeneratedColumn()
  ID: number;

  @Column({ type: "varchar", length: 255, nullable: true })
  serviceKhmer: string;

  @Column({ type: "varchar", length: 225, nullable: true })
  serviceEnglish: string;

  @Column({ type: "double", nullable: true })
  price: number;

  @Column({ type: "text", nullable: true })
  remark: string;

  @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
  createdDate: Date;

  @Column({ type: "int", nullable: false, default: 1 })
  isActive: number;

  @OneToMany(() => CostService, (cs) => cs.costServiceItem)
  costServices: CostService[];
}