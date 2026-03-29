import { EntityRepository, getCustomRepository, Repository } from 'typeorm';
import { ResponseBody } from './responseBody';
import { Status } from '../../controller/base.controller';
import { ThcPredataCarrier } from '../entity/thcpredata.entity';
import { ThcPredataConsigneeRepository } from './thcpredata_consignee.repository';
import { ThcPredataContainerSizeRepository } from './thcpredata_containersize.repository';
import { CarrierRepository } from './carrier.repository';

@EntityRepository(ThcPredataCarrier)
export class ThcPredataCarrierRepository extends Repository<ThcPredataCarrier> {

    async saveThcPredata(thcpredata: ThcPredataCarrier) {
        let response = new ResponseBody();
        try {

            let consignee = thcpredata.thcPredataConsignee
            let containerSize = thcpredata.thcPredataDepositSize

            let thcContainerSize = await getCustomRepository(ThcPredataContainerSizeRepository).savethcPredataContainerSize(containerSize)
            let thcConsignee = await getCustomRepository(ThcPredataConsigneeRepository).savethcPredataConsignee(consignee)

            thcpredata.thcPredataConsignee = consignee
            thcpredata.thcPredataDepositSize = containerSize

            if (thcConsignee.status == Status.success && thcContainerSize.status == Status.success) {
                return await this.save(thcpredata)
                    .then(() => {
                        response.body = ["Success"];
                        response.status = Status.success;
                        return Promise.resolve(response);
                    })
            } else {
                response.body = ["Can't Save Thc Predata"]
                response.status = Status.server_error
                return Promise.resolve(response)
            }


        } catch (error) {
            response.body = [error.message]
            response.status = Status.server_error
            return Promise.resolve(response)
        }
    }

    getThcPredataList(pageIndex, pageSize): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            return this.createQueryBuilder("thcpredata")
                .innerJoinAndSelect("thcpredata.user", "user")
                .leftJoinAndSelect("thcpredata.carrier", "carrier")
                .leftJoinAndSelect("thcpredata.thcPredataConsignee", "thcPredataConsignee")
                .leftJoinAndSelect("thcpredata.thcPredataDepositSize", "thcPredataDepositSize")

                .orderBy("thcpredata.ID", "DESC")
                .skip(pageIndex)
                .take(pageSize)

                .where("thcpredata.isActive = 1")
                .getMany().then(x => {
                    resBody.body = x
                    resBody.status = Status.success
                    return Promise.resolve(resBody)
                })

        } catch (error) {
            console.log(error)
            resBody.status = Status.server_error
            resBody.body = [error]
            return Promise.resolve(resBody);
        }
    }

    getAllThcPredataList(): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            return this.createQueryBuilder("thcpredata")
                .leftJoinAndSelect("thcpredata.carrier", "carrier")
                .leftJoinAndSelect("thcpredata.thcPredataConsignee", "thcPredataConsignee")
                .leftJoinAndSelect("thcPredataConsignee.consignee", "consignee")
                .leftJoinAndSelect("thcpredata.thcPredataDepositSize", "thcPredataDepositSize")
                .leftJoinAndSelect("thcPredataDepositSize.containerSize", "containerSize")

                .where("thcpredata.isActive = 1")
                .getMany().then(x => {
                    resBody.body = x
                    resBody.status = Status.success
                    return Promise.resolve(resBody)
                })

        } catch (error) {
            console.log(error)
            resBody.status = Status.server_error
            resBody.body = [error]
            return Promise.resolve(resBody);
        }
    }

    getCountThcPredata(): Promise<any> {
        try {
            return this.createQueryBuilder("thcpredata")
                .where("thcpredata.isActive = 1")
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

    getThcPredataByID(thcpredataID): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            return this.createQueryBuilder("thcpredata")
                .innerJoinAndSelect("thcpredata.user", "user")
                .leftJoinAndSelect("thcpredata.carrier", "carrier")
                .leftJoinAndSelect("thcpredata.thcPredataConsignee", "thcPredataConsignee")
                .leftJoinAndSelect("thcPredataConsignee.consignee", "consignee")
                .leftJoinAndSelect("thcpredata.thcPredataDepositSize", "thcPredataDepositSize")
                .leftJoinAndSelect("thcPredataDepositSize.containerSize", "containerSize")

                .where("thcpredata.ID=:thcpredataID and thcpredata.isActive = 1", { thcpredataID: thcpredataID })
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
* @param removeThcePredata
*/
    async removeThcePredata(ID: number) {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            return await this.update({ ID: ID }, { isActive: 0 }).then(async res => {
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

    /**
* 
* @param getThcPredataByName
*/
    async getThcPredataByName(carrierName) {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
                return this.createQueryBuilder("thcpredata")
                .innerJoinAndSelect("thcpredata.user", "user")
                .leftJoinAndSelect("thcpredata.carrier", "carrier")
                .leftJoinAndSelect("thcpredata.thcPredataConsignee", "thcPredataConsignee")
                .leftJoinAndSelect("thcPredataConsignee.consignee", "consignee")
                .leftJoinAndSelect("thcpredata.thcPredataDepositSize", "thcPredataDepositSize")
                .leftJoinAndSelect("thcPredataDepositSize.containerSize", "containerSize")

                .where("REPLACE(lower(carrierName),' ','') like :carrierName and thcpredata.isActive = 1", { "carrierName": '%' + carrierName.toLowerCase().replace(/\s+/g, "") + '%' })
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
            resBody.body = [error.message]
            resBody.status = Status.server_error
            return Promise.resolve(resBody)
        }
    }

}