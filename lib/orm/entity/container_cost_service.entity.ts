import { Column, Entity, ManyToOne, PrimaryGeneratedColumn, JoinColumn } from "typeorm";
import { ContainerCost } from "./container_cost.entity";
import { CostServiceItem } from "./cost_service_item.entity";

@Entity({ name: "tblCostService" })
export class CostService {
  @PrimaryGeneratedColumn()
  ID: number;

  @Column({ type: "int", nullable: true })
  costID: number;

  @Column({ type: "int", nullable: true })
  costServiceItemID: number;

  @Column({ type: "double", nullable: true })
  amount: number;

  @Column({ type: "text", nullable: true })
  remark: string;

  @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
  createdDate: Date;

  @Column({ type: "int", nullable: false, default: 1 })
  isActive: number;

  // @ManyToOne(() => ContainerCost, (cs) => cs.costServices)
  // @JoinColumn({ name: "costID" })
  // cost: ContainerCost;

  @ManyToOne(type => ContainerCost, cost => cost.costServices)
  @JoinColumn({ name: "costID" })
  cost: ContainerCost

  @ManyToOne(() => CostServiceItem, (item) => item.costServices)
  @JoinColumn({ name: "costServiceItemID" })
  costServiceItem: CostServiceItem;
}