import { EntityRepository } from "typeorm";
import { Repository } from 'typeorm';
import { SubCustomer } from "../entity/sub.customer.entity";
import { Status } from '../../controller/base.controller';
import { ResponseBody } from "./responseBody";

@EntityRepository(SubCustomer)
export class SubCustomerRepository extends Repository<SubCustomer>{

    /**
     * 
     * @param subCustomer 
     * @description for update existing record
     */
    async saveSubCustomer(subCustomer: SubCustomer[]) {
        try {
            console.log("subCustomerTest")
            console.log(subCustomer)
            return await this.save(subCustomer)
                .then(
                    async x => {
                        let res: ResponseBody<any> = new ResponseBody()
                        res.status = Status.success
                        res.body = ["Success"]
                        return Promise.resolve(res)
                    })

        } catch (error) {
            console.log(error)
            let res: ResponseBody<any> = new ResponseBody()
            res.status = Status.server_error
            res.body = [error]
            return Promise.resolve(res)
        }
    }

}