import { EntityRepository } from "typeorm";
import { Repository } from 'typeorm';
import { BillingCode } from "../entity/billing.code.entity";

@EntityRepository(BillingCode)
export class BillingCodeRepository extends Repository<BillingCode>{

}