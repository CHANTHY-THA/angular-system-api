import { Repository, EntityRepository } from 'typeorm';
import { ResponseBody } from './responseBody';
import { Status } from '../../controller/base.controller';
import { MandatoryCustomer } from '../entity/mandatory_customer.entity';

@EntityRepository(MandatoryCustomer)
export class MandatoryCustomerRepository extends Repository<MandatoryCustomer> {
    async saveMandatoryCustomer(mandatoryData) {
        let response = new ResponseBody();
        try {
            await this.save(mandatoryData);
            response.body = [Status.success];
            response.status = Status.success;
            return Promise.resolve(response);

        } catch (error) {
            response.body = [error.message];
            response.status = Status.logic_error;
            return Promise.resolve(response);
        }
    }
}