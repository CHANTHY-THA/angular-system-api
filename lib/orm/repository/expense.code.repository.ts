import { EntityRepository } from "typeorm";
import { Repository } from 'typeorm';
import { ExpenseCode } from "../entity/expense.code.enitity";

@EntityRepository(ExpenseCode)
export class ExpenseCodeRepository extends Repository<ExpenseCode>{
}