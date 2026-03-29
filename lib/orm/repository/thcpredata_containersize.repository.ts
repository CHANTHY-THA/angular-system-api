import { EntityRepository, Repository } from 'typeorm';
import { ResponseBody } from './responseBody';
import { Status } from '../../controller/base.controller';
import { ThcPredataContainerSize } from '../entity/thcpredata_containersize.entity';

@EntityRepository(ThcPredataContainerSize)
export class ThcPredataContainerSizeRepository extends Repository<ThcPredataContainerSize> {

    async savethcPredataContainerSize(thccontainersize: ThcPredataContainerSize[]) {
        
        let response = new ResponseBody();
        return await this.save(thccontainersize)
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