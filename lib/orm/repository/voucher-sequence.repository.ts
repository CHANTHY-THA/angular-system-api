import { EntityRepository } from "typeorm";
import { Repository } from 'typeorm';
import { VoucherSequence } from "../entity/voucher-sequence.entity";

@EntityRepository(VoucherSequence)
export class VoucherCodeRepository extends Repository<VoucherSequence> {

}