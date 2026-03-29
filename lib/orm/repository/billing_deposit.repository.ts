import { EntityRepository, Repository, getCustomRepository } from 'typeorm';
import { ResponseBody } from './responseBody';
import { Status } from '../../controller/base.controller';
import { BillingDeposit } from '../entity/billing_deposit.entity';
import { BookingRepository } from './booking.repository';
@EntityRepository(BillingDeposit)
export class BillingDepositRepository extends Repository<BillingDeposit> {

    async saveBillingDeposit(rate) {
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

    getBillingDepositList(fromDate: any, toDate: any, pageIndex: number, pageSize: number, isViewAll: any): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            return this.createQueryBuilder("deposit")
                .leftJoinAndSelect("deposit.booking", "booking")
                .leftJoinAndSelect("booking.customer", "customer")
                .orderBy("deposit.modifyDate", "DESC")
                .skip(pageIndex)
                .take(pageSize)

                .where("(deposit.isActive = 1 and (date(deposit.createdDate) >= :fromDate and date(deposit.createdDate) <= :toDate))",
                    { "fromDate": fromDate, "toDate": toDate })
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

    getCountBillingDeposit(fromDate: any, toDate: any, pageIndex: number, pageSize: number, isViewAll: any): Promise<any> {
        try {
            return this.createQueryBuilder("deposit")
                .where("(deposit.isActive = 1 and (date(deposit.createdDate) >= :fromDate and date(deposit.createdDate) <= :toDate))",
                    { "fromDate": fromDate, "toDate": toDate })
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

    getBillingDepositByID(depositID): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            return this.createQueryBuilder("deposit")
                .innerJoinAndSelect("deposit.booking", "booking")
                .innerJoinAndSelect("booking.customer", "customer")

                .where("deposit.ID=:ID", { ID: depositID })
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

    getBillingDepositByCKSNFile(CKSNFile): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            return this.createQueryBuilder("deposit")
                .leftJoinAndSelect("deposit.booking", "booking")
                .leftJoinAndSelect("booking.customer", "customer")

                .where("(deposit.CKSNFile like :CKSNFile and deposit.isActive = 1)", { "CKSNFile": '%' + CKSNFile + '%' })

                .getMany().then(x => {
                    resBody.body = x
                    resBody.status = Status.success
                    return Promise.resolve(resBody)
                })
                .catch(err => {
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

    async removeBillingDeposit(depositID, modifyDate, lastmodifyBy) {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            return await this.update({ ID: depositID },
                {
                    isActive: 0,
                    modifyDate: modifyDate,
                    lastmodifyBy: lastmodifyBy

                }).then(async res => {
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

    async saveDataCustomerDepositImport(dataImport: any) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {

            let bks = await getCustomRepository(BookingRepository).find({ CKSNFile: dataImport.CKFILE.trim() });
            if (bks.length > 0) {
                let bk = bks[0];
                // let customerDeposits = await this.find({ CKSNFile: dataImport.CKFILE.trim() });
                // if (customerDeposits.length == 0) {
                let customerDeposit = new BillingDeposit();
                customerDeposit.bookingID = bk.ID;

                if (dataImport.CKFILE) {
                    customerDeposit.CKSNFile = dataImport.CKFILE;
                }
                if (dataImport.TAX_AMOUNT) {
                    customerDeposit.amount = dataImport.TAX_AMOUNT;
                }
                if (dataImport.DESCRIPTION) {
                    customerDeposit.description = dataImport.DESCRIPTION;
                }
                if (dataImport.REF_NO) {
                    customerDeposit.refNo = dataImport.REF_NO;
                }
                if (dataImport.DATE) {
                    customerDeposit.receiveDate = dataImport.DATE;
                }
                if (dataImport.BANK_COA) {
                    customerDeposit.bankCoa = dataImport.BANK_COA;
                }
                if (dataImport.BUY_DUTY_TAX) {
                    customerDeposit.buyDutyTax = dataImport.BUY_DUTY_TAX;
                }
                if (dataImport.MODIFY_BY) {
                    customerDeposit.lastmodifyBy = dataImport.MODIFY_BY;
                }
                if (dataImport.MODIFY_DATE) {
                    customerDeposit.modifyDate = dataImport.MODIFY_DATE;
                }

                await this.save(customerDeposit).then(
                    async x => {
                        resBody.status = Status.success
                        resBody.body = ["Success"]
                    })

                // update service item
                // } else if (customerDeposits.length == 1) {
                //     customerDeposits[0].lastmodifyBy = dataImport.MODIFY_BY;
                //     customerDeposits[0].modifyDate = dataImport.MODIFY_DATE;

                //     await this.save(customerDeposits[0]).then(
                //         async x => {
                //             resBody.status = Status.success
                //             resBody.body = ["Success"]
                //         })
                // }

            } else {
                resBody.status = Status.logic_error
                resBody.body = ["CKSNFile not found(រកកូដមិនឃើញ)"]
            }

            return Promise.resolve(resBody)

        } catch (error) {
            console.log(error)
            resBody.status = Status.server_error
            resBody.body = [error]
            return Promise.resolve(resBody);
        }
    }


    /**
  * @method getBillingDepositReport
  * @param
  */
    getBillingDepositReport(filter: FilterReportModel): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            return this.query("CALL sp_getBillingDepositReport('" +
                filter.fromDate + "', '"
                + filter.toDate + "', '"
                + filter.selectionDate
                + "');")
                .then(x => {
                    resBody.body = x[0]
                    resBody.status = Status.success
                    return Promise.resolve(resBody)
                })
                .catch(err => {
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

}