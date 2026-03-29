import { EntityRepository, Repository } from 'typeorm';
import { ResponseBody } from './responseBody';
import { Status } from '../../controller/base.controller';
import { ExpenseTemplate } from '../entity/expense_template.entity';


@EntityRepository(ExpenseTemplate)
export class ExpenseTemplateRepository extends Repository<ExpenseTemplate> {
    async saveExpenseTemplate(expensetemplate) {
        let response = new ResponseBody();
        return await this.save(expensetemplate)
            .then(() => {
                response.body = ["Success"];
                response.status = Status.success;
                return Promise.resolve(response);
            })
            .catch(error => {
                response.body = [error.message];
                response.status = Status.logic_error;
                return Promise.resolve(response);
            })
    }

    async getExpTemList() {
        let response = new ResponseBody();
        return await this.createQueryBuilder("exptem")

            .getMany().then(res => {
                response.body = res;
                response.status = Status.success;
                return Promise.resolve(response);
            })
            .catch(error => {
                response.body = [error.message];
                response.status = Status.logic_error;
                return Promise.resolve(response);
            })
    }

    async getShareExpenseTemplate(officeID, isViewAll) {

        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            return this.createQueryBuilder("expensetemplate")
                .innerJoinAndSelect("expensetemplate.template", "template")
                .innerJoinAndSelect("expensetemplate.office", "office")
                .orderBy("template.title", "ASC")
                .where("(expensetemplate.officeID = :officeID and expensetemplate.isActive = 1 and template.isActive = 1)",
                    { "officeID": officeID })
                .orWhere("(expensetemplate.isActive = 1 and template.isActive = 1 and :isViewAll=true)",
                    { "isViewAll": isViewAll })

                .getMany().then(x => {
                    resBody.body = x
                    resBody.status = Status.success
                    return Promise.resolve(resBody)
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

    /**
  * 
  * @param RemoveEpense
  */
    async removeExpenseTemplate(exptemID: number) {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            return await this.update({ ID: exptemID }, { isActive: 0 }).then(async res => {
                resBody.body = ["Success"]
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

    /**
  * 
  * @param getExpenseTemplateByID
  */
    async getExpenseTemplateByID(exptempID: number) {

        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            return this.createQueryBuilder("expensetemplate")
                .where("expensetemplate.exptempID =:exptempID and expensetemplate.isActive = 1", { exptempID: exptempID })
                .getMany().then(x => {
                    resBody.body = x
                    resBody.status = Status.success
                    return Promise.resolve(resBody)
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

    async getExportExpenseTemplate() {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const x = await this.query("CALL sp_getExportExpenseTemplate");
            resBody.body = x[0];
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            let rr: ResponseBody<any> = new ResponseBody();
            rr.body = [err];
            rr.status = Status.logic_error;
            return await Promise.resolve(rr);
        }
    }

}