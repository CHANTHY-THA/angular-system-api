import { EntityRepository, Repository, getCustomRepository } from 'typeorm';
import { ResponseBody } from './responseBody';
import { Status } from '../../controller/base.controller';
import { Service_Operation } from '../entity/service_operation.entity';
import { CoaRepository } from './coa.repository';

@EntityRepository(Service_Operation)
export class ServiceOperationRepository extends Repository<Service_Operation> {

    async saveServiceOperation(serviceops) {
        console.log(serviceops);

        let response = new ResponseBody();
        return await this.save(serviceops)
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

    getListserviceOperations(pageIndex, pageSize): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            return this.createQueryBuilder("serviceoperation")

                .skip(pageIndex)
                .take(pageSize)
                .leftJoinAndSelect("serviceoperation.coa", "coa")
                .orderBy("serviceoperation.ID", "DESC")

                .where("serviceoperation.isActive = 1")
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

    getAllListserviceOperations(): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            return this.createQueryBuilder("serviceoperation")

                .leftJoinAndSelect("serviceoperation.coa", "coa")
                .orderBy("serviceoperation.ID", "DESC")

                .where("serviceoperation.isActive = 1")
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
   * getCountServiceOperations
   */
    getCountServiceOperations(): Promise<any> {
        try {
            return this.createQueryBuilder("serviceoperation")

                .where("serviceoperation.isActive = 1")
                .getCount().then(
                    x => {
                        let res: ResponseBody<any> = new ResponseBody()
                        res.status = Status.success
                        res.body = [x]
                        return Promise.resolve(res)
                    }
                )
        } catch (error) {
            let res: ResponseBody<any> = new ResponseBody()
            res.status = Status.server_error
            res.body = [error]
            return Promise.resolve(res)
        }
    }

    /**
   * 
   * @param ID 
   */
    getServiceOperationByID(ID): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            return this.createQueryBuilder("serviceoperation")
                .innerJoinAndSelect("serviceoperation.coa", "coa")
                .where("serviceoperation.ID=:ID", { ID: ID })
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

    /**
   * 
   * @param serviceName
   */
    getServiceOperationByName(serviceName): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            return this.createQueryBuilder("serviceoperation")
                .innerJoinAndSelect("serviceoperation.coa", "coa")

                .where("(REPLACE(lower(Kh_name),' ','') like :KhName or REPLACE(lower(En_name),' ', '') like :EnName) and serviceoperation.isActive = 1", {
                    "KhName": '%' + serviceName.toLowerCase().replace(/\s+/g, "") + '%', "EnName": '%' + serviceName.toLowerCase().replace(/\s+/g, "") + '%'
                })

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


    /**
    * @method removeCarrierByID
    * @param ID 
    */
    removeServiceOperation(ID: number) {
        let res: ResponseBody<any> = new ResponseBody()
        try {
            return this.update({ ID: ID }, { isActive: 0 }).then(x => {
                res.body = ["Deleted"]
                res.status = Status.success
                return Promise.resolve(res)
            })
                .catch(err => {
                    res.status = Status.logic_error
                    res.body = [err.message]
                    return Promise.resolve(res);
                })

        } catch (error) {
            let res: ResponseBody<any> = new ResponseBody()
            res.status = Status.server_error
            res.body = [error]
            return Promise.resolve(res)
        }
    }

    // =========================Check existing pre expense list==========================
    async checkExistingPreExpenseByName(data: any) {
        try {
            return await
                this.createQueryBuilder("serviceoperation")
                    .where("(REPLACE(lower(Kh_name),' ','') = :Kh_name or REPLACE(lower(En_name),' ','') = :En_name) and serviceoperation.isActive = 1", {
                        Kh_name: "" + data.KH_NAME.toLowerCase().replace(/\s+/g, ""), En_name: "" + data.EN_NAME.toLowerCase().replace(/\s+/g, "")
                    })
                    .getCount()
                    .then(res => {
                        let response = new ResponseBody<any>();
                        response.body = [res]
                        response.status = Status.success
                        return Promise.resolve(response);
                    })
                    .catch(error => {
                        let response = new ResponseBody<any>();
                        response.body = [-1]
                        response.status = Status.logic_error
                        return Promise.resolve(response);
                    })
        }
        catch (error) {
            return Promise.resolve(error)
        }
    }


}