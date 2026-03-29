import { Status } from '../../controller/base.controller';
import { Dryport } from "../entity/dryport.entity";
import { EntityRepository, Repository } from "typeorm";
import { ResponseBody } from "./responseBody";

@EntityRepository(Dryport)
export class DryportfieldRepository extends Repository<Dryport> {

    async saveDryPort(dryPort: any): Promise<any> {
        let response: ResponseBody<any> = new ResponseBody();
        try {
            await this.save(dryPort);
            response.body = dryPort;
            response.status = Status.success;
            return Promise.resolve(response);

        } catch (error) {
            response.status = Status.server_error;
            response.body = [error];
            return Promise.resolve(response);
        }
    }

    getAllDryPortList(): Promise<any> {
        let response: ResponseBody<any> = new ResponseBody();
        try {
            return this.createQueryBuilder("dryport")
                .orderBy('dryport.ID', 'ASC')
                .where("dryport.isActive = '1'")
                .getMany().then(x => {
                    response.body = x
                    response.status = Status.success
                    return Promise.resolve(response)
                })
                .catch(err => {
                    response.body = [err.message]
                    response.status = Status.logic_error
                    return Promise.resolve(response)
                })

        } catch (error) {
            response.status = Status.server_error
            response.body = [error]
            return Promise.resolve(response);
        }
    }

    getDryPortList(filter: FilterReportModel): Promise<any> {
        let response: ResponseBody<any> = new ResponseBody();
        try {
            return this.createQueryBuilder("dryport")
                .orderBy('dryport.ID', 'DESC')
                .skip(filter.pageIndex)
                .take(filter.pageSize)

                .where("dryport.isActive = '1'")
                .getMany().then(x => {
                    response.body = x
                    response.status = Status.success
                    return Promise.resolve(response)
                })
                .catch(err => {
                    response.body = [err.message]
                    response.status = Status.logic_error
                    return Promise.resolve(response)
                })

        } catch (error) {
            response.status = Status.server_error
            response.body = [error]
            return Promise.resolve(response);
        }
    }

    getCountDryPort(): Promise<any> {
        let response: ResponseBody<any> = new ResponseBody();
        try {
            return this.createQueryBuilder("dryport")
                .orderBy('dryport.ID', 'ASC')
                .where("dryport.isActive = '1'")
                .getCount().then(x => {
                    response.body = [x]
                    response.status = Status.success
                    return Promise.resolve(response)
                })
                .catch(err => {
                    response.body = [err.message]
                    response.status = Status.logic_error
                    return Promise.resolve(response)
                })

        } catch (error) {
            response.status = Status.server_error
            response.body = [error]
            return Promise.resolve(response);
        }
    }

    async getDryPortByID(id: number): Promise<any> {
        let response: ResponseBody<any> = new ResponseBody();
        try {
            const dryport = await this.createQueryBuilder("dryport")
                .where("dryport.ID = :id", { id: id })
                .andWhere("dryport.isActive = '1'")
                .getOne();

            response.body = [dryport];
            response.status = Status.success;
            return Promise.resolve(response);

        } catch (error) {
            response.status = Status.server_error
            response.body = [error]
            return Promise.resolve(response);
        }
    }

    async getDryPortByName(name: string): Promise<any> {
        let response: ResponseBody<any> = new ResponseBody();
        try {
            const result = await this.createQueryBuilder("dryport")
                .where("(REPLACE(lower(khName),' ','') like :khmerName or REPLACE(lower(engName),' ','') like :englishName) and dryport.isActive = 1",
                    { "khmerName": "%" + name.toLowerCase().replace(/\s+/g, "") + "%", "englishName": "%" + name.toLowerCase().replace(/\s+/g, "") + "%" })
                .getMany();

            response.body = result;
            response.status = Status.success;
            return Promise.resolve(response);

        } catch (error) {
            response.status = Status.server_error
            response.body = [error]
            return Promise.resolve(response);
        }
    }

    async removeDryPortByID(id: number): Promise<any> {
        let response: ResponseBody<any> = new ResponseBody();
        try {
            await this.update({ ID: id }, { isActive: 0 });
            response.body = [Status.success];
            response.status = Status.success;
            return Promise.resolve(response);

        } catch (error) {
            response.status = Status.server_error
            response.body = [error]
            return Promise.resolve(response);
        }
    }
}