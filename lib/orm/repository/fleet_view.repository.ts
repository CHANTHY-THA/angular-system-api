import { EntityRepository, Repository, getRepository, getCustomRepository, QueryBuilder, getManager, getConnectionManager, getConnection } from 'typeorm';
import { Status } from '../../controller/base.controller';
import { ResponseBody } from './responseBody';
import { FleetView } from '../entity/fleet_view.entity';
import { FleetViewGroupRepository } from './fleet_view_group.repository';

@EntityRepository(FleetView)
export class FleetViewRepository extends Repository<FleetView> {

    async addFleetView(fleetView: FleetView) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            await getCustomRepository(FleetViewGroupRepository).addFleetViewGroup(fleetView.fleetGroup);
            const res = await this.save(fleetView);
            resBody.body = ["Success"];
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            resBody.status = Status.logic_error;
            resBody.body = [err.message];
            return await Promise.resolve(resBody);
        }
    }

    async getFleetViewByID(ID: number) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const res = await this.createQueryBuilder("fleetView")
                .leftJoinAndSelect("fleetView.fleetGroup", "fleetGroup")
                .leftJoinAndSelect("fleetView.page", "page")
                .where("fleetView.userID =:ID and fleetView.status = 1", { ID: ID })
                .getOne();
            resBody.body = [res];
            resBody.status = Status.success;
            return Promise.resolve(resBody);
        } catch (error) {
            resBody.status = Status.logic_error;
            resBody.body = [error.message];
            return Promise.resolve(resBody);
        }
    }

}