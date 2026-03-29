import { EntityRepository, Repository } from "typeorm";
import { ResponseBody } from "./responseBody";
import { Status } from "../../controller/base.controller";
import { DutyTaxItem } from "../entity/duty_tax_item.entity";

@EntityRepository(DutyTaxItem)
export class DutyTaxItemRepository extends Repository<DutyTaxItem> {

    async saveDutyTaxService(dutyTaxService: DutyTaxItem) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            return await this.save(dutyTaxService).then(async => {
                resBody.body = ["Success"];
                resBody.status = Status.success;
                return Promise.resolve(resBody);
            })

        } catch (error) {
            resBody.body = [error.message];
            resBody.status = Status.server_error;
            return Promise.resolve(resBody);
        }
    }

    async getDutyTaxServiceByID(id: number) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const dutyTaxService = await this.createQueryBuilder("serviceItem")
                .leftJoinAndSelect("serviceItem.coa", "coa")
                .orderBy("serviceItem.ID", "DESC")
                .where("serviceItem.ID = :ID and serviceItem.isActive = 1",
                    { ID: id })
                .getOne();
            resBody.body = [dutyTaxService]
            resBody.status = Status.success
            return Promise.resolve(resBody)

        } catch (error) {
            resBody.body = [error.message];
            resBody.status = Status.server_error;
            return Promise.resolve(resBody);
        }
    }

    async getDutyTaxServiceByName(name: string) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const dutyTaxService = await this.createQueryBuilder("serviceItem")
                .leftJoinAndSelect("serviceItem.coa", "coa")
                .orderBy("serviceItem.ID", "ASC")

                .where("(REPLACE(lower(En_name),' ','') like :englishName) and serviceItem.isActive = 1",
                    { "englishName": "%" + name.toLowerCase().replace(/\s+/g, "") + "%" })

                .getMany();
            resBody.body = dutyTaxService;
            resBody.status = Status.success;
            return Promise.resolve(resBody);

        } catch (error) {
            resBody.body = [error.message];
            resBody.status = Status.server_error;
            return Promise.resolve(resBody);
        }
    }

    async getAllDutyTaxItem() {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            return this.createQueryBuilder("serviceItem")
                .leftJoinAndSelect("serviceItem.coa", "coa")
                .orderBy("serviceItem.ID", "DESC")

                .where("serviceItem.isActive = 1")
                .getMany().then(x => {
                    resBody.body = x
                    resBody.status = Status.success
                    return Promise.resolve(resBody)
                })

        } catch (error) {
            resBody.body = [error.message];
            resBody.status = Status.server_error;
            return Promise.resolve(resBody);
        }
    }

    async getListDutyTaxItem(filter: FilterReportModel) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            return this.createQueryBuilder("serviceItem")
                .skip(filter.pageIndex)
                .take(filter.pageSize)
                .leftJoinAndSelect("serviceItem.coa", "coa")
                .orderBy("serviceItem.ID", "DESC")

                .where("serviceItem.isActive = 1")
                .getMany().then(x => {
                    resBody.body = x
                    resBody.status = Status.success
                    return Promise.resolve(resBody)
                })

        } catch (error) {
            resBody.body = [error.message];
            resBody.status = Status.server_error;
            return Promise.resolve(resBody);
        }
    }

    async getCountDutyTaxService(filter: FilterReportModel) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            return this.createQueryBuilder("serviceItem")
                .where("serviceItem.isActive = 1")
                .getCount().then(res => {
                    resBody.body = [res]
                    resBody.status = Status.success
                    return Promise.resolve(resBody)
                })

        } catch (error) {
            resBody.body = [error.message];
            resBody.status = Status.server_error;
            return Promise.resolve(resBody);
        }
    }

    async removeDutyTaxServiceByID(filter: FilterReportModel) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const updateResult = await this.update(
                { ID: filter.ID },
                {
                    isActive: false,
                    modify_by: filter.modify_by,
                    modify_date: filter.modify_date
                }
            );

            if (updateResult.affected && updateResult.affected > 0) {
                resBody.body = ["Removed"];
                resBody.status = Status.success;
            } else {
                resBody.body = ["No record found to remove"];
                resBody.status = Status.logic_error;
            }
        } catch (error) {
            resBody.body = [error.message];
            resBody.status = Status.logic_error;
        }
        return resBody;
    }
}