import { EntityRepository, Repository } from 'typeorm';
import { ResponseBody } from './responseBody';
import { Status } from '../../controller/base.controller';
import { ThcPredataConsignee } from '../entity/thcpredata_consignee.entity';

@EntityRepository(ThcPredataConsignee)
export class ThcPredataConsigneeRepository extends Repository<ThcPredataConsignee> {

    async savethcPredataConsignee(thcconsignee: ThcPredataConsignee[]) {
        
        let response = new ResponseBody();
        return await this.save(thcconsignee)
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