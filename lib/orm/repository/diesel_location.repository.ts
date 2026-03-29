import { EntityRepository, Repository } from "typeorm";
import { Status } from '../../controller/base.controller';
import { ResponseBody } from "./responseBody";
import { DieselLocation } from "../entity/diesel_location.entity";

let resBody: ResponseBody<any> = new ResponseBody();

@EntityRepository(DieselLocation)
export class DieselLocationRepository extends Repository<DieselLocation> {

    async saveDieselLocation(dieselLocation: any) {
        try {
            await this.save(dieselLocation);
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

    async getDieselLocationByID(id: number) {
        try {
            const result = await this.createQueryBuilder("dieselLocation")
                .leftJoinAndSelect("dieselLocation.border", "border")
                .where("dieselLocation.ID = :ID and dieselLocation.isActive = 1", { ID: id })
                .getOne();

            resBody.body = [result];
            resBody.status = Status.success;
            return Promise.resolve(resBody);
        } catch (error) {
            console.log(error);
            resBody.status = Status.server_error;
            resBody.body = [error];
            return Promise.resolve(resBody);
        }
    }

    async getAllDieselLocationList() {
        try {
            const result = await this.createQueryBuilder("dieselLocation")
                .where("dieselLocation.isActive = 1")
                .addOrderBy("dieselLocation.ID", "DESC")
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

    async getDieselLocationList(filter: FilterReportModel) {
        try {
            const result = await this.createQueryBuilder("dieselLocation")
                .leftJoinAndSelect("dieselLocation.border", "border")
                .orderBy("dieselLocation.ID", "DESC")
                .skip(filter.pageIndex)
                .take(filter.pageSize)
                .where("dieselLocation.isActive = 1")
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

    async getCountDieselLocation() {
        try {
            const result = await this.createQueryBuilder("dieselLocation")
                .leftJoinAndSelect("dieselLocation.border", "border")
                .where("dieselLocation.isActive = 1")
                .getCount();

            resBody.body = [result];
            resBody.status = Status.success;
            return Promise.resolve(resBody);
        } catch (error) {
            console.log(error);
            resBody.status = Status.server_error;
            resBody.body = [error];
            return Promise.resolve(resBody);
        }
    }

    async getDieselLocationByFilter(location: string) {
        try {
            const result = await this.createQueryBuilder("dieselLocation")
                .leftJoinAndSelect("dieselLocation.border", "border")
                .where("REPLACE(lower(location),' ','') = :location1 and dieselLocation.isActive = 1",
                    { "location1": "" + location.toLowerCase().replace(/\s+/g, "") })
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

    async deleteDieselLocationByID(ID: number) {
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