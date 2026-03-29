import { EntityRepository, Repository } from 'typeorm';
import { ResponseBody } from './responseBody';
import { Status } from '../../controller/base.controller';
import { BillingRateService } from '../entity/billing_rate_servic.entity';

@EntityRepository(BillingRateService)
export class BillingRateServiceRepository extends Repository<BillingRateService> {

    async saveRateService(rateService) {
        
        let response = new ResponseBody();
        return await this.save(rateService)
            .then(() => {
                response.body = ["Success"];
                response.status = Status.success;
                return Promise.resolve(response);
            })
            .catch(error => {
                response.body = [error.message];
                response.status = Status.logic_error;
                return Promise.resolve(response);
            })
    }


}