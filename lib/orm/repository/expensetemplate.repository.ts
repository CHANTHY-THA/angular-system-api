import { EntityRepository, getCustomRepository, Repository } from "typeorm";
import { ResponseBody } from "./responseBody";
import { Status } from "../../controller/base.controller";
import { ExpenseTemplateEntity } from "../entity/expensetemplate.entity";
import { ExpenseServiceRepository } from "./expense_serviceoperation.repository";

@EntityRepository(ExpenseTemplateEntity)
export class TemplateRepository extends Repository<ExpenseTemplateEntity> {

    async saveTemplate(template: ExpenseTemplateEntity) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            let extemplate = template.servicetemplate;
            await getCustomRepository(ExpenseServiceRepository).saveServiceTemplate(extemplate);
            template.servicetemplate = extemplate;

            return await this.save(template)
                .then((res) => {
                    resBody.body = ["Success"];
                    resBody.status = Status.success;
                    return Promise.resolve(resBody);
                })
                .catch((error) => {
                    resBody.body = [error.message];
                    resBody.status = Status.logic_error;
                    return Promise.resolve(resBody);
                });
        } catch (error) {
            resBody.body = [error.message];
            resBody.status = Status.server_error;
            return Promise.resolve(resBody);
        }
    }

    getListExpenseTemplate(pageIndex, pageSize, operationID, isViewAll): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            return this.createQueryBuilder("template")
                // .leftJoinAndSelect("template.servicetemplate", "servicetemplate")
                // .leftJoinAndSelect("servicetemplate.serviceops", "serviceops")
                // .leftJoinAndSelect("template.operation", "operation")

                .orderBy("template.title", "ASC")
                .skip(pageIndex)
                .take(pageSize)

                // .where("(template.isActive = 1 and template.operationID =:operationID and :isViewAll=false)",
                //     { operationID: operationID, isViewAll: isViewAll }
                // )
                // .orWhere("(template.isActive = 1 and :isViewAll=true)", {
                //     isViewAll: isViewAll,
                // })
                .where("template.isActive = 1")

                .getMany()
                .then((x) => {
                    resBody.body = x;
                    resBody.status = Status.success;
                    return Promise.resolve(resBody);
                })
                .catch((err) => {
                    resBody.body = [err];
                    resBody.status = Status.logic_error;
                    return Promise.resolve(resBody);
                });
        } catch (error) {
            console.log(error);
            resBody.status = Status.server_error;
            resBody.body = [error];
            return Promise.resolve(resBody);
        }
    }

    getCountExpenseTemplate(operationID, isViewAll): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            return this.createQueryBuilder("template")
                // .where("(template.isActive = 1 and template.operationID =:operationID and :isViewAll=false)",
                //     { operationID: operationID, isViewAll: isViewAll })
                // .orWhere("(template.isActive = 1 and :isViewAll=true)", {
                //     isViewAll: isViewAll,
                // })
                .where("template.isActive = 1")

                .getCount()
                .then((x) => {
                    resBody.body = [x];
                    resBody.status = Status.success;
                    return Promise.resolve(resBody);
                })
                .catch((err) => {
                    resBody.body = [err];
                    resBody.status = Status.logic_error;
                    return Promise.resolve(resBody);
                });
        } catch (error) {
            console.log(error);
            resBody.status = Status.server_error;
            resBody.body = [error];
            return Promise.resolve(resBody);
        }
    }

    /**
     *
     * @param getTemplateByID
     */
    async getTemplateByID(ID: number) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            return this.createQueryBuilder("template")
                .leftJoinAndSelect("template.servicetemplate", "servicetemplate")
                .leftJoinAndSelect("servicetemplate.serviceops", "serviceops")
                .where("template.ID =:ID and template.isActive = 1", { ID: ID })
                .getMany()
                .then((x) => {
                    resBody.body = x;
                    resBody.status = Status.success;
                    return Promise.resolve(resBody);
                })
                .catch((err) => {
                    resBody.body = [err];
                    resBody.status = Status.logic_error;
                    return Promise.resolve(resBody);
                });
        } catch (error) {
            resBody.status = Status.server_error;
            resBody.body = [error];

            return Promise.resolve(resBody);
        }
    }

    /**
     *
     * @param removeTemplate
     */
    async removeTemplate(ID: number) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            return await this.update({ ID: ID }, { isActive: 0 })
                .then(async (res) => {
                    resBody.body = ["Success"];
                    resBody.status = Status.success;
                    return Promise.resolve(resBody);
                })
                .catch((error) => {
                    resBody.body = [error.message];
                    resBody.status = Status.logic_error;
                    return Promise.resolve(resBody);
                });
        } catch (error) {
            resBody.body = [error.message];
            resBody.status = Status.server_error;
            return Promise.resolve(resBody);
        }
    }

    /**
     *
     * @param onSearchTemplateByName
     */
    async onSearchTemplateByName(name) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            return await this.createQueryBuilder("template")
                // .leftJoinAndSelect("template.servicetemplate", "servicetemplate")
                // .leftJoinAndSelect("servicetemplate.serviceops", "serviceops")
                .leftJoinAndSelect("template.operation", "operation")

                .orderBy("template.title", "ASC")

                .where("REPLACE(lower(title),' ','') like :name and template.isActive = 1",
                    { "name": '%' + name.toLowerCase().replace(/\s+/g, "") + '%' })
                .getMany()
                .then((res) => {
                    resBody.body = res;
                    resBody.status = Status.success;
                    return Promise.resolve(resBody);
                })
                .catch((error) => {
                    resBody.body = [error.message];
                    resBody.status = Status.logic_error;
                    return Promise.resolve(resBody);
                });
        } catch (error) {
            resBody.body = [error.message];
            resBody.status = Status.server_error;
            return Promise.resolve(resBody);
        }
    }
}
