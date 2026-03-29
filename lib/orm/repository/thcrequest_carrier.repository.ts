import { EntityRepository, Repository } from 'typeorm';
import { ResponseBody } from './responseBody';
import { Status } from '../../controller/base.controller';
import { ThcRequestCarrier } from '../entity/thcrequest_carrier.entity';

@EntityRepository(ThcRequestCarrier)
export class ThcRequestCarrierRepository extends Repository<ThcRequestCarrier> {

    async savethcexpenseCarrier(thccarrier: ThcRequestCarrier[]) {
        
        let response = new ResponseBody();
        return await this.save(thccarrier)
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