import { EntityRepository, Repository } from "typeorm";
import { ContainerDiesel } from "../entity/container_diesel.entity";
import { Status } from '../../controller/base.controller';
import { ResponseBody } from "./responseBody";

let resBody: ResponseBody<any> = new ResponseBody();

@EntityRepository(ContainerDiesel)
export class ContainerDieselRepository extends Repository<ContainerDiesel> {

    async saveContainerDiesel(diesel: any) {
        try {
            await this.save(diesel);
            resBody.body = [Status.success];
            resBody.status = Status.success;
            return Promise.resolve(resBody);
        } catch (error) {
            console.log(error);
            resBody.status = Status.server_error;
            resBody.body = [error];
            return Promise.resolve(resBody);
        }
    }

    async getDieselByContainerID(containerID: number) {
        try {
            const result = await this.createQueryBuilder("diesel")
                .leftJoinAndSelect("diesel.booking", "booking")
                .leftJoinAndSelect("diesel.dieselLocation", "dieselLocation")
                .leftJoinAndSelect("diesel.status", "status")
                .where("diesel.containerID = :containerID and diesel.isActive = 1", { containerID: containerID })
                .getMany();

            resBody.body = result;
            resBody.status = Status.success;
            return Promise.resolve(resBody);
        } catch (error) {
            console.log(error);
            resBody.status = Status.server_error;
            resBody.body = [error];
            return Promise.resolve(resBody);
        }
    }

    async deleteDieselByID(ID: number) {
        try {
            await this.update({ ID: ID }, { isActive: false })
            resBody.body = [Status.success];
            resBody.status = Status.success;
            return Promise.resolve(resBody);
        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }
}