import { EntityRepository, Repository } from 'typeorm';
import { ResponseBody } from './responseBody';
import { Status } from '../../controller/base.controller';
import { ExpenseCustomer } from '../entity/expense_customer.entity';

@EntityRepository(ExpenseCustomer)
export class ExpenseCustomerRepository extends Repository<ExpenseCustomer> {
    async saveCustomerExpense(customerExpense: ExpenseCustomer): Promise<any> {
        let resBody = new ResponseBody();
        try {
            await this.save(customerExpense);
            resBody.body = [Status.success];
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (error) {
            resBody.body = [error.message];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }

    getAllExpenseCustomers(): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            return this.createQueryBuilder("customerExpense")
                .where("customerExpense.isActive = 1")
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

    async getCustomerExpenseList(filter: FilterReportModel): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const res = await this.createQueryBuilder("customerExpense")
                .leftJoinAndSelect("customerExpense.customer", "customer")
                .leftJoinAndSelect("customerExpense.booking", "booking")
                .orderBy("customerExpense.createdDate", "DESC")
                .skip(filter.pageIndex)
                .take(filter.pageSize)

                .where("customerExpense.isActive = 1")
                .getMany();
            resBody.body = res;
            resBody.status = Status.success;
            return await Promise.resolve(resBody);

        } catch (error) {
            resBody.status = Status.server_error
            resBody.body = [error]
            return Promise.resolve(resBody);
        }
    }

    async getCountCustomerExpense(): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const res = await this.createQueryBuilder("customerExpense")
                .where("customerExpense.isActive = 1")
                .getCount();
            resBody.body = [res];
            resBody.status = Status.success;
            return await Promise.resolve(resBody);

        } catch (error) {
            resBody.status = Status.server_error
            resBody.body = [error]
            return Promise.resolve(resBody);
        }
    }

    async getCustomerExpenseByID(ID: number): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const res = await this.createQueryBuilder("customerExpense")
                .leftJoinAndSelect("customerExpense.customer", "customer")
                .leftJoinAndSelect("customerExpense.booking", "booking")
                .where("customerExpense.ID=:ID", { ID: ID })
                .getMany();
            resBody.body = res;
            resBody.status = Status.success;
            return await Promise.resolve(resBody);

        } catch (error) {
            resBody.status = Status.server_error;
            resBody.body = [error];
            return Promise.resolve(resBody);
        }
    }

    async removeCustomerExpenseByID(ID: number): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            return await this.update({ ID: ID }, { isActive: 0 })
                .then(res => {
                    resBody.body = ["Deleted"];
                    resBody.status = Status.success;
                    return Promise.resolve(resBody);
                })
                .catch(error => {
                    resBody.body = [error.message]
                    resBody.status = Status.logic_error
                    return Promise.resolve(resBody);
                })

        } catch (error) {
            resBody.status = Status.server_error
            resBody.body = [error]
            return Promise.resolve(resBody);
        }
    }

    async getCustomerExpenseByName(name: any): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const res = await this.createQueryBuilder("customerExpense")
                .leftJoinAndSelect("customerExpense.customer", "customer")
                .leftJoinAndSelect("customerExpense.booking", "booking")

                .where("REPLACE(lower(customerExpense.name),' ','') like :name and customerExpense.isActive = 1", 
                    { "name": '%' + name.toLowerCase().replace(/\s+/g, "") + '%' })
                .getMany();
            resBody.body = res;
            resBody.status = Status.success;
            return await Promise.resolve(resBody);

        } catch (error) {
            resBody.status = Status.server_error
            resBody.body = [error]
            return Promise.resolve(resBody);
        }
    }
}