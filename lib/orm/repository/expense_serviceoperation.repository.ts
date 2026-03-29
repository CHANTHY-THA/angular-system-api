import { EntityRepository, Repository } from 'typeorm';
import { ResponseBody } from './responseBody';
import { Status } from '../../controller/base.controller';
import { ExpenseServiceOperation } from '../entity/expense_serviceoperation.entity';

@EntityRepository(ExpenseServiceOperation)
export class ExpenseServiceRepository extends Repository<ExpenseServiceOperation> {

    async saveExpense(expense) {

        let response = new ResponseBody();
        return await this.save(expense)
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

    async saveServiceTemplate(template) {
        let response = new ResponseBody();
        return await this.save(template)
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

    /**
 * 
 * @param removeServiceExpense
 */
    async removeExpenseServiceoperation(ID: number) {

        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            return await this.delete({ ID: ID }).then(async res => {
                resBody.body = ["Deleted"]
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