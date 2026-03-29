import { EntityRepository, Repository } from 'typeorm';
import { Status } from '../../controller/base.controller';
import { ResponseBody } from './responseBody';
import { GroupBorderType } from '../entity/group_border.type.entity';

@EntityRepository(GroupBorderType)
export class GroupBorderTypeRepository extends Repository<GroupBorderType> {

    async saveGroupBorderType(borderType: GroupBorderType) {
        let response = new ResponseBody<any>();
        try {
            return await this.save(borderType)
                .then(res => {
                    response.body = ["Success"];
                    response.status = Status.success;
                    return Promise.resolve(response);
                })
                .catch(error => {
                    response.body = [error.message]
                    response.status = Status.logic_error
                    return Promise.resolve(response);
                })
        }
        catch (error) {
            return Promise.resolve(error)
        }
    }
}