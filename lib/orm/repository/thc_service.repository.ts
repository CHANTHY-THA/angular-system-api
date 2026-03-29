import { EntityRepository, Repository } from 'typeorm';
import { ResponseBody } from './responseBody';
import { Status } from '../../controller/base.controller';
import { ThcService } from '../entity/thc_sale_service.entity';
@EntityRepository(ThcService)
export class ThcServiceRepository extends Repository<ThcService> {

    async saveThcService(thcService: ThcService) {
        let response = new ResponseBody();
        return await this.save(thcService)
            .then(() => {
                response.body = [Status.success];
                response.status = Status.success;
                return Promise.resolve(response);
            })
            .catch(error => {
                response.body = [error.message];
                response.status = Status.logic_error;
                return Promise.resolve(response);
            })
    }

    async getAllThcServiceList(): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const result = await this.createQueryBuilder("thcService")
                .leftJoinAndSelect("thcService.coa", "coa")
                .orderBy("thcService.ID", "DESC")

                .where("thcService.isActive = 1")
                .getMany();
            resBody.body = result;
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }

    getThcServiceList(filter: FilterReportModel): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            return this.createQueryBuilder("thcService")
                .skip(filter.pageIndex)
                .take(filter.pageSize)
                .leftJoinAndSelect("thcService.coa", "coa")
                .orderBy("thcService.ID", "DESC")

                .where("thcService.isActive = 1")
                .getMany().then(x => {
                    resBody.body = x;
                    resBody.status = Status.success;
                    return Promise.resolve(resBody);
                })
                .catch(err => {
                    resBody.body = [err]
                    resBody.status = Status.logic_error
                    return Promise.resolve(resBody)
                });
        } catch (error) {
            resBody.status = Status.server_error
            resBody.body = [error]

            return Promise.resolve(resBody);
        }
    }

    getCountThcService(): Promise<any> {
        let res: ResponseBody<any> = new ResponseBody();
        try {
            return this.createQueryBuilder("rate")
                .where("rate.isActive = 1")
                .getCount().then(result => {
                    res.status = Status.success;
                    res.body = [result];
                    return Promise.resolve(res);
                }
                )
        } catch (error) {
            res.status = Status.server_error
            res.body = [error]
            return Promise.resolve(res)
        }
    }

    getThcServiceByID(ID: number): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            return this.createQueryBuilder("rate")
                .innerJoinAndSelect("rate.coa", "coa")

                .where("rate.ID=:ID", { ID: ID })
                .getMany().then(x => {
                    let rr: ResponseBody<any> = new ResponseBody()
                    rr.body = x
                    rr.status = Status.success
                    return Promise.resolve(rr)
                })
                .catch(err => {
                    console.log(err)
                    let rr: ResponseBody<any> = new ResponseBody()
                    rr.body = [err]
                    rr.status = Status.logic_error
                    return Promise.resolve(rr)
                });
        } catch (error) {
            console.log(error)
            resBody.status = Status.server_error
            resBody.body = [error]
            return Promise.resolve(resBody);
        }
    }

    async removeThcServiceByID(ID: number): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            return await this.update({ ID: ID }, { isActive: 0 }).then(res => {
                resBody.body = [Status.success];
                resBody.status = Status.success;
                return Promise.resolve(resBody);
            }).catch(err => {
                console.log(err)
                resBody.body = [err]
                resBody.status = Status.logic_error
                return Promise.resolve(resBody)
            });

        } catch (error) {
            console.log(error)
            resBody.status = Status.server_error
            resBody.body = [error]
            return Promise.resolve(resBody);
        }
    }

    getThcServiceByFilter(filter: FilterReportModel): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            return this.createQueryBuilder("service")
                .leftJoinAndSelect("service.coa", "coa")

                .where("service.serviceName like :serviceName and service.isActive = 1", {
                    "serviceName": '%' + filter.criterial + '%'
                })

                .getMany().then(res => {
                    resBody.body = res;
                    resBody.status = Status.success;
                    return Promise.resolve(resBody);
                })
                .catch(err => {
                    console.log(err);
                    resBody.body = [err];
                    resBody.status = Status.logic_error;
                    return Promise.resolve(resBody);
                });

        } catch (error) {
            console.log(error)
            resBody.status = Status.server_error
            resBody.body = [error]
            return Promise.resolve(resBody);
        }
    }
}