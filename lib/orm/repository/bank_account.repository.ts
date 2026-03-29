import { EntityRepository, Repository } from 'typeorm';
import { ResponseBody } from './responseBody';
import { Status } from '../../controller/base.controller';
import { BankAccount } from '../entity/bank_account';

@EntityRepository(BankAccount)
export class BankAccountRepository extends Repository<BankAccount> {

    getBankAccountList(): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            return this.createQueryBuilder("bankAccount")
                .getMany().then(res => {
                    resBody.body = res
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
}