import { EntityRepository, Repository } from 'typeorm';
import { ResponseBody } from './responseBody';
import { Status } from '../../controller/base.controller';
import { GroupDepartment } from '../entity/group-department.entity';

@EntityRepository(GroupDepartment)
export class GroupDepartmentRepository extends Repository<GroupDepartment> {

    async saveGroupDepartment(grd: any) {
        let response = new ResponseBody();
        try {
            await this.save(grd);
            response.status = Status.success;
            return Promise.resolve(response);
        } catch (error) {
            response.body = [error.message];
            response.status = Status.logic_error;
            return Promise.resolve(response);
        }
    }

}