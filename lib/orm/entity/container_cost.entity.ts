import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Container } from "./container.entity";
import { CostService } from "./container_cost_service.entity";
import { User } from "./user";
import { PreDefinedField } from "./preDefinedField.entity";

@Entity({ name: "tblContainerCost" })
export class ContainerCost {
  @PrimaryGeneratedColumn()
  ID: number;

  @Column({ type: "int", nullable: true })
  userID: number;

  @Column({ type: "int", nullable: true })
  containerID: number;

  @Column({ type: "int", nullable: true })
  paidByID: number;

  @Column({ type: "int", nullable: true })
  statusID: number;

  @Column({ type: "double", nullable: true })
  totalAmount: number;

  @Column({ type: "nvarchar", length: 100, unique: true })
  CKSNFile: string;

  @Column({ type: "text", nullable: true })
  modifyBy: string;

  @Column({ type: "text", nullable: true })
  remark: string;

  @Column({ type: "timestamp", nullable: true })
  paidDate: Date;

  @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
  modifyDate: Date;

  @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
  createdDate: Date;

  @Column({ type: "int", nullable: false, default: 1 })
  isActive: number;

  @ManyToOne(type => User)
  @JoinColumn({ name: "userID" })
  user: User

  @ManyToOne(type => User)
  @JoinColumn({ name: "paidByID" })
  paidBy: User

  @ManyToOne(type => PreDefinedField)
  @JoinColumn({ name: "statusID" })
  status: PreDefinedField

  @ManyToOne((type) => Container)
  @JoinColumn({ name: "containerID" })
  container: Container;

  @OneToMany(type => CostService, costServices => costServices.cost)
  @JoinColumn()
  costServices: CostService[];

}