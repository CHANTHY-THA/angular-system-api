import { EntityRepository, Repository } from 'typeorm';
import { Status } from '../../controller/base.controller';
import { ResponseBody } from './responseBody';
import { FleetViewGroup } from '../entity/fleet_view_group.entity';

@EntityRepository(FleetViewGroup)
export class FleetViewGroupRepository extends Repository<FleetViewGroup> {

    async addFleetViewGroup(fleetViewGroup) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const res = await this.save(fleetViewGroup);
            resBody.body = ["Success"];
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            resBody.status = Status.logic_error;
            resBody.body = [err.message];
            return await Promise.resolve(resBody);
        }
    }

}