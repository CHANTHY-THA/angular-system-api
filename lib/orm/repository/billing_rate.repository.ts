import { EntityRepository, Repository, getCustomRepository } from 'typeorm';
import { ResponseBody } from './responseBody';
import { Status } from '../../controller/base.controller';
import { BillingRate } from '../entity/billing_rate.entity';
import { CoaRepository } from './coa.repository';
import { DateUtil } from 'utilities';
@EntityRepository(BillingRate)
export class BillingRateRepository extends Repository<BillingRate> {

    async saveBillingRate(rate) {
        let response = new ResponseBody();
        return await this.save(rate)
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

    getListBillingRate(pageIndex, pageSize): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            return this.createQueryBuilder("rate")
                .skip(pageIndex)
                .take(pageSize)
                .leftJoinAndSelect("rate.coa", "coa")
                .leftJoinAndSelect("rate.serviceMode", "serviceMode")
                .leftJoinAndSelect("rate.serviceType", "serviceType")
                .orderBy("rate.ID", "DESC")

                .where("rate.isActive = 1")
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

    getAllListRateservice(): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            return this.createQueryBuilder("rate")
                .leftJoinAndSelect("rate.coa", "coa")
                .leftJoinAndSelect("rate.serviceMode", "serviceMode")
                .leftJoinAndSelect("rate.serviceType", "serviceType")
                .orderBy('rate.En_name', 'ASC')

                .where("rate.isActive = 1")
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

    getCountRateService(): Promise<any> {
        try {
            return this.createQueryBuilder("rate")
                .where("rate.isActive = 1")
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

    getRateByID(rateID: any): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            return this.createQueryBuilder("rate")
                .innerJoinAndSelect("rate.coa", "coa")
                // .leftJoinAndSelect("rate.serviceMode", "serviceMode")
                // .leftJoinAndSelect("rate.serviceType", "serviceType")

                .where("rate.ID=:ID", { ID: rateID })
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

    async removeBillingServiceByID(serviceID, modify_date, modify_by): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            return await this.update({ ID: serviceID },
                {
                    isActive: 0,
                    modify_date: modify_date,
                    modify_by: modify_by

                }).then(res => {
                    resBody.body = ["Removed"]
                    resBody.status = Status.success
                    return Promise.resolve(resBody)
                })
                .catch(err => {
                    console.log(err)
                    resBody.body = [err]
                    resBody.status = Status.logic_error
                    return Promise.resolve(resBody)
                });

        } catch (error) {
            console.log(error)
            resBody.status = Status.server_error
            resBody.body = [error]
            return Promise.resolve(resBody);
        }
    }

    async getBillingServiceByName(filter: FilterReportModel): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const res = await this.createQueryBuilder("service")
                .leftJoinAndSelect("service.coa", "coa")
                .leftJoinAndSelect("service.serviceMode", "serviceMode")
                .leftJoinAndSelect("service.serviceType", "serviceType")
                .take(Number(process.env.limit_size))

                .where("(REPLACE(lower(Kh_name),' ','') like :KhName or REPLACE(lower(En_name),' ', '') like :EnName) and service.isActive = 1",
                    {
                        "KhName": '%' + filter.criterial.toLowerCase().replace(/\s+/g, "") + '%',
                        "EnName": '%' + filter.criterial.toLowerCase().replace(/\s+/g, "") + '%'
                    })

                .getMany();

            resBody.body = res;
            resBody.status = Status.success;
            return await Promise.resolve(resBody);

        } catch (error) {
            console.log(error);
            resBody.status = Status.server_error;
            resBody.body = [error];
            return Promise.resolve(resBody);
        }
    }

    async saveDataImportBilling(dataImport: any) {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            let coas = await getCustomRepository(CoaRepository).find({ Coa_code: ("" + dataImport.ACCOUNT_CODE).trim() });
            if (coas.length > 0 && coas.length == 1) {
                let coa = coas[0];
                let services = await this.find({
                    where: {
                        Kh_name: ("" + dataImport.KH_NAME).trim(),
                        En_name: ("" + dataImport.EN_NAME).trim(),
                        coaID: ("" + coa.ID).trim(),
                        isActive: true
                    }
                });

                // create new service item
                if (services.length == 0) {
                    let service = new BillingRate();
                    service.coaID = coa.ID;

                    if (dataImport.KH_NAME) {
                        service.Kh_name = dataImport.KH_NAME;
                    }
                    if (dataImport.EN_NAME) {
                        service.En_name = dataImport.EN_NAME;
                    }
                    if (dataImport.COST) {
                        service.Cost = dataImport.COST;
                    }
                    if (dataImport.DESCRIPTION) {
                        service.Description = dataImport.DESCRIPTION;
                    }
                    if (dataImport.SERVICE_MODE_CODE) {
                        service.serviceModeID = dataImport.SERVICE_MODE_CODE;
                    }
                    if (dataImport.SERVICE_TYPE_CODE) {
                        service.serviceTypeID = dataImport.SERVICE_TYPE_CODE;
                    }
                    if (dataImport.MODIFY_BY) {
                        service.modify_by = dataImport.MODIFY_BY;
                    }
                    if (dataImport.MODIFY_DATE) {
                        service.modify_date = dataImport.MODIFY_DATE;
                    }

                    await this.save(service).then(
                        async x => {
                            resBody.status = Status.success
                            resBody.body = ["Success"]
                        })

                    // update service item
                } else if (services.length == 1) {
                    services[0].serviceModeID = dataImport.SERVICE_MODE_CODE;
                    services[0].serviceTypeID = dataImport.SERVICE_TYPE_CODE;
                    services[0].main_service = dataImport.MAIN_SERVICE;

                    await this.save(services[0]).then(
                        async x => {
                            resBody.status = Status.success
                            resBody.body = ["Success"]
                        })

                } else {
                    resBody.status = Status.logic_error
                    resBody.body = ["Service is existing(ឈ្មោះមានរួចហើយ)"]
                }

            } else {
                resBody.status = Status.logic_error
                resBody.body = ["Coa not found(រកកូដមិនឃើញ)"]
            }

            return Promise.resolve(resBody)

        } catch (error) {
            console.log(error)
            resBody.status = Status.server_error
            resBody.body = [error]
            return Promise.resolve(resBody);
        }
    }

}