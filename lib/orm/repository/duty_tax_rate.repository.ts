import { EntityRepository, Repository } from 'typeorm';
import { ResponseBody } from './responseBody';
import { Status } from '../../controller/base.controller';
import { DutyTaxRate } from '../entity/duty_tax_rate.entity';

@EntityRepository(DutyTaxRate)
export class DutyTaxRateRepository extends Repository<DutyTaxRate> {

    async saveDutyTaxRate(dutyTaxRate: DutyTaxRate) {
        let response = new ResponseBody();
        return await this.save(dutyTaxRate)
            .then(res => {
                response.body = [res];
                response.status = Status.success;
                return Promise.resolve(response);
            })
            .catch(error => {
                response.body = [error.message];
                response.status = Status.logic_error;
                return Promise.resolve(response);
            })
    }

    async getDutyTaxRateList(filter: FilterReportModel): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const result = await this.createQueryBuilder("rate")
                .leftJoinAndSelect("rate.rateType", "rateType")
                .orderBy("rate.ID", "DESC")
                .skip(filter.pageIndex)
                .take(filter.pageSize)
                .where("rate.isActive = 1")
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

    async getCountDutyTaxRate(): Promise<any> {
        let res: ResponseBody<any> = new ResponseBody();
        try {
            const result = await this.createQueryBuilder("rate")
                .where("rate.isActive = 1")
                .getCount();

            res.status = Status.success;
            res.body = [result];
            return await Promise.resolve(res);
        } catch (error) {
            res.status = Status.server_error
            res.body = [error]
            return Promise.resolve(res)
        }
    }

    async getDutyTaxRateByID(id: number): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            try {
                const x = await this.createQueryBuilder("rate")
                    .where("rate.ID=:ID", { ID: id })
                    .getMany();
                let rr: ResponseBody<any> = new ResponseBody();
                rr.body = x;
                rr.status = Status.success;
                return await Promise.resolve(rr);
            } catch (err) {
                console.log(err);
                let rr_1: ResponseBody<any> = new ResponseBody();
                rr_1.body = [err];
                rr_1.status = Status.logic_error;
                return await Promise.resolve(rr_1);
            }
        } catch (error) {
            console.log(error)
            resBody.status = Status.server_error
            resBody.body = [error]
            return Promise.resolve(resBody);
        }
    }

    async getDutyTaxRateByDate(date: any, typeID: number): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const res = await this.createQueryBuilder("rate")
                .leftJoinAndSelect("rate.rateType", "rateType")
                .orderBy("rate.ID", "DESC")
                .where("(rate.typeID = :typeID and rate.isActive = 1 and (date(rate.createdDate) = :date))",
                    { "typeID": typeID, "date": date }
                )
                .getMany();
            resBody.status = Status.success;
            resBody.body = res;
            return await Promise.resolve(resBody);
        } catch (error) {
            resBody.status = Status.server_error
            resBody.body = [error]
            return Promise.resolve(resBody)
        }
    }

    async getDutyTaxRateByFilter(date: any): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const res = await this.createQueryBuilder("rate")
                .leftJoinAndSelect("rate.rateType", "rateType")
                .orderBy("rate.ID", "DESC")
                .where("(rate.isActive = 1 and (date(rate.createdDate) = :date))",
                    { "date": date }
                )
                .getMany();
            resBody.status = Status.success;
            resBody.body = res;
            return await Promise.resolve(resBody);
        } catch (error) {
            resBody.status = Status.server_error
            resBody.body = [error]
            return Promise.resolve(resBody)
        }
    }

    async getLatestDutyTaxRate(): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const res = await this.createQueryBuilder("rate")
                .orderBy("rate.ID", "DESC")
                .where("rate.isActive = 1")
                .getOne();
            resBody.status = Status.success;
            resBody.body = [res];
            return await Promise.resolve(resBody);
        } catch (error) {
            resBody.status = Status.server_error
            resBody.body = [error]
            return Promise.resolve(resBody)
        }
    }

    async deleteDutyTaxByID(id: number): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            return await this.update({ ID: id }, { isActive: false }).then(async res => {
                resBody.body = ["Removed"]
                resBody.status = Status.success
                return Promise.resolve(resBody)
            })
                .catch(error => {
                    resBody.body = [error.message]
                    resBody.status = Status.logic_error
                    return Promise.resolve(resBody)
                })
        } catch (error) {
            resBody.body = [error.message]
            resBody.status = Status.server_error
            return Promise.resolve(resBody)
        }
    }
}