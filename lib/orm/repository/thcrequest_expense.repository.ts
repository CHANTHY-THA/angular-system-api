import { EntityRepository, getCustomRepository, Repository } from 'typeorm';
import { ResponseBody } from './responseBody';
import { Status } from '../../controller/base.controller';
import { ThcRequestExpense } from '../entity/thcrequest_expense.entity';
import { ThcRequestCarrierRepository } from './thcrequest_carrier.repository';
import { FileUploadModel } from '../../orm/entity/file_upload.entity';
import * as dotenv from "dotenv";
dotenv.config();

const SERVER_IP_GET_FILE = process.env.SERVER_IP_GET_FILE || "localhost";

@EntityRepository(ThcRequestExpense)
export class ThcRequestExpenseRepository extends Repository<ThcRequestExpense> {

    async saveThcRequestExpense(thcexpense: ThcRequestExpense) {
        let response = new ResponseBody();
        try {
            let carrier = thcexpense.thcRequestcarrier;
            let thccarrier = await getCustomRepository(ThcRequestCarrierRepository).savethcexpenseCarrier(carrier);
            thcexpense.thcRequestcarrier = carrier;

            if (thccarrier.status == Status.success) {
                return await this.save(thcexpense)
                    .then(() => {
                        response.body = ["Success"];
                        response.status = Status.success;
                        return Promise.resolve(response);
                    })
            } else {
                response.body = ["Can't Save Thc Request"]
                response.status = Status.server_error
                return Promise.resolve(response)
            }


        } catch (error) {
            response.body = [error.message]
            response.status = Status.server_error
            return Promise.resolve(response)
        }
    }

    async getThcRequestExpenseList(pageIndex: number, pageSize: number, thcrequestStatusID: any, operationID: any, groupID: any, isViewAll: any): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        let thcStatusReject = Status.expenseStatusID_Reject;
        try {
            try {
                const x = await this.createQueryBuilder("thcrequest")
                    .innerJoinAndSelect("thcrequest.user", "user")
                    .leftJoinAndSelect("thcrequest.approveby", "approveby")
                    .leftJoinAndSelect("thcrequest.booking", "booking")
                    .leftJoinAndSelect("booking.consignee", "consignee")
                    .leftJoinAndSelect("booking.shipperExporterSeller", "shipperExporterSeller")
                    .leftJoinAndSelect("booking.customer", "customer")
                    .leftJoinAndSelect("booking.operation", "operation")
                    .leftJoinAndSelect("thcrequest.thcStatus", "thcStatus")
                    // .leftJoinAndSelect("thcrequest.thcRequestcarrier", "thcRequestcarrier")
                    // .leftJoinAndSelect("thcRequestcarrier.container", "container")
                    .orderBy("thcrequest.modifyDate", "DESC")
                    .skip(pageIndex)
                    .take(pageSize)

                    // Operation condition
                    .where("((thcrequest.thcStatusID = :thcrequestStatusID or thcrequest.thcStatusID = :thcStatusReject) and thcrequest.isActive = 1 and thcrequest.operationID = :operationID and :isViewAll=false)",
                        { "thcrequestStatusID": thcrequestStatusID, "thcStatusReject": thcStatusReject, "operationID": operationID, "isViewAll": isViewAll })
                    .orWhere("(0 = :thcrequestStatusID and thcrequest.isActive = 1 and thcrequest.operationID = :operationID and :isViewAll=false)",
                        { "thcrequestStatusID": thcrequestStatusID, "operationID": operationID, "isViewAll": isViewAll })

                    // Admin permission
                    .orWhere("(:thcrequestStatusID=0 and thcrequest.isActive = 1 and :isViewAll=true)",
                        { "thcrequestStatusID": thcrequestStatusID, "isViewAll": isViewAll })
                    .orWhere("(thcrequest.thcStatusID = :thcrequestStatusID and thcrequest.isActive = 1 and :isViewAll=true)",
                        { "thcrequestStatusID": thcrequestStatusID, "isViewAll": isViewAll })

                    .getMany();
                resBody.body = x;
                resBody.status = Status.success;
                return await Promise.resolve(resBody);
            } catch (err) {
                let rr: ResponseBody<any> = new ResponseBody();
                rr.body = [err];
                rr.status = Status.logic_error;
                return await Promise.resolve(rr);
            }

        } catch (error) {
            console.log(error)
            resBody.status = Status.server_error
            resBody.body = [error]
            return Promise.resolve(resBody);
        }
    }

    /**
* @@method getCountExpenses
*/
    getCountThcRequest(thcrequestStatusID, operationID, isViewAll): Promise<any> {
        let thcStatusReject = Status.expenseStatusID_Reject
        try {
            return this.createQueryBuilder("thcrequest")
                // Operation condition
                .where("((thcrequest.thcStatusID = :thcrequestStatusID or thcrequest.thcStatusID = :thcStatusReject) and thcrequest.isActive = 1 and thcrequest.operationID = :operationID and :isViewAll=false)",
                    { "thcrequestStatusID": thcrequestStatusID, "thcStatusReject": thcStatusReject, "operationID": operationID, "isViewAll": isViewAll })
                .orWhere("(0 = :thcrequestStatusID and thcrequest.isActive = 1 and thcrequest.operationID = :operationID and :isViewAll=false)",
                    { "thcrequestStatusID": thcrequestStatusID, "operationID": operationID, "isViewAll": isViewAll })
                // Admin permission
                .orWhere("(:thcrequestStatusID=0 and thcrequest.isActive = 1 and :isViewAll=true)",
                    { "thcrequestStatusID": thcrequestStatusID, "isViewAll": isViewAll })
                .orWhere("(thcrequest.thcStatusID = :thcrequestStatusID and thcrequest.isActive = 1 and :isViewAll=true)",
                    { "thcrequestStatusID": thcrequestStatusID, "isViewAll": isViewAll })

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

    async getThcRequestExpenseByID(thcID: any): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        let folderName = "file_upload_thc";
        try {
            try {
                const x = await this.createQueryBuilder("thcrequest")
                    .innerJoinAndSelect("thcrequest.user", "user")
                    .innerJoinAndSelect("user.group", "group")
                    .innerJoinAndSelect("group.department", "department")
                    .leftJoinAndSelect("thcrequest.booking", "booking")
                    .leftJoinAndSelect("booking.container", "container")
                    .leftJoinAndSelect("booking.operation", "operation")
                    .leftJoinAndSelect("booking.consignee", "consignee")
                    .leftJoinAndSelect("booking.customer", "customer")
                    .leftJoinAndSelect("booking.shipperExporterSeller", "shipperExporterSeller")
                    .leftJoinAndSelect("booking.carrier", "carrier")
                    .leftJoinAndSelect("booking.mode", "mode")
                    .leftJoinAndSelect("booking.pol", "pol")
                    .leftJoinAndSelect("booking.pod", "pod")
                    .leftJoinAndSelect("thcrequest.approveby", "approveby")
                    .leftJoinAndSelect("thcrequest.thcStatus", "thcStatus")
                    .leftJoinAndSelect("thcrequest.thcRequestcarrier", "thcRequestcarrier")
                    .leftJoinAndSelect("thcRequestcarrier.serviceItem", "serviceItem")
                    .leftJoinAndSelect("thcRequestcarrier.description", "description")
                    .leftJoinAndSelect("thcRequestcarrier.container", "thcContainer")
                    // .leftJoinAndSelect("thcrequest.fileUpload", "fileUpload")
                    .leftJoinAndMapMany(
                        "thcrequest.fileUpload",
                        FileUploadModel,
                        "fileUpload",
                        "fileUpload.serviceID = thcrequest.serviceID"
                    )
                    .orderBy("fileUpload.ID", "ASC")

                    .where("thcrequest.ID=:thcID and thcrequest.isActive = 1", { thcID: thcID })
                    .getOne();

                if (x && x.fileUpload && Array.isArray(x.fileUpload)) {
                    x.fileUpload = x.fileUpload.map((f: FileUploadModel) => ({
                        ...f,
                        url: `${SERVER_IP_GET_FILE}/files/${folderName}/${f.fileName}`,
                    }));
                }

                let rr: ResponseBody<any> = new ResponseBody();
                rr.body = [x];
                rr.status = Status.success;
                return await Promise.resolve(rr);
            } catch (err) {
                console.log(err);
                let rr_1: ResponseBody<any> = new ResponseBody();
                rr_1.body = [err];
                rr_1.status = Status.logic_error;
                return await Promise.resolve(rr_1);
            }


        } catch (error) {
            console.log(error)
            resBody.status = Status.server_error
            resBody.body = [error]
            return Promise.resolve(resBody);
        }
    }

    async getThcRequestByCKSNFile(filter: FilterReportModel): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const result = await this.createQueryBuilder("thcrequest")
                .innerJoinAndSelect("thcrequest.user", "user")
                .leftJoinAndSelect("thcrequest.approveby", "approveby")
                .leftJoinAndSelect("thcrequest.booking", "booking")
                .leftJoinAndSelect("booking.consignee", "consignee")
                .leftJoinAndSelect("booking.customer", "customer")
                .leftJoinAndSelect("booking.shipperExporterSeller", "shipperExporterSeller")
                .leftJoinAndSelect("booking.operation", "operation")
                .leftJoinAndSelect("thcrequest.thcStatus", "thcStatus")
                .orderBy("thcrequest.ID", "DESC")
                .take(Number(process.env.limit_size))

                .where("(thcrequest.CKSNFile like :CKSNFile and thcrequest.isActive = 1 and thcrequest.operationID = :operationID)",
                    { "CKSNFile": "%" + filter.CKSNFile + "%", "operationID": filter.userID, "ckoperationID": filter.userID, "groupID": filter.groupID })

                .orWhere("(thcrequest.CKSNFile like :CKSNFile and thcrequest.isActive = 1 and :isViewAll=true)",
                    { "CKSNFile": "%" + filter.CKSNFile + "%", "groupID": filter.groupID, "isViewAll": filter.isViewAll })

                .getMany();

            resBody.body = result;
            resBody.status = Status.success;
            return await Promise.resolve(resBody);

        } catch (error) {
            console.log(error);
            resBody.status = Status.server_error;
            resBody.body = [error];
            return Promise.resolve(resBody);
        }
    }

    /**
    * 
    * @param getThcRequestByFilter
    */
    async getThcRequestByFilter(fromDate: any, toDate: any, thcStatusID: any, operationID: any, isViewAll: any): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            try {
                const x = await this.createQueryBuilder("thcrequest")
                    .innerJoinAndSelect("thcrequest.user", "user")
                    .leftJoinAndSelect("thcrequest.approveby", "approveby")
                    .leftJoinAndSelect("thcrequest.booking", "booking")
                    .leftJoinAndSelect("booking.consignee", "consignee")
                    .leftJoinAndSelect("booking.customer", "customer")
                    .leftJoinAndSelect("booking.shipperExporterSeller", "shipperExporterSeller")
                    .leftJoinAndSelect("booking.operation", "operation")
                    .leftJoinAndSelect("thcrequest.thcStatus", "thcStatus")
                    // .leftJoinAndSelect("thcrequest.thcRequestcarrier", "thcRequestcarrier")
                    // .leftJoinAndSelect("thcRequestcarrier.container", "container")
                    .orderBy("thcrequest.modifyDate", "DESC")

                    .where("(thcrequest.thcStatusID = :thcStatusID and thcrequest.isActive = 1 and (date(thcrequest.createdDate) >= :fromDate and date(thcrequest.createdDate) <= :toDate) and thcrequest.operationID = :operationID and :isViewAll=false)",
                        { "thcStatusID": thcStatusID, "fromDate": fromDate, "toDate": toDate, "operationID": operationID, "isViewAll": isViewAll })
                    .orWhere("(0 = :thcStatusID and thcrequest.isActive = 1 and (date(thcrequest.createdDate) >= :fromDate and date(thcrequest.createdDate) <= :toDate) and thcrequest.operationID = :operationID and :isViewAll=false)",
                        { "thcStatusID": thcStatusID, "fromDate": fromDate, "toDate": toDate, "operationID": operationID, "isViewAll": isViewAll })
                    .orWhere("(:thcStatusID=0 and thcrequest.isActive = 1 and (date(thcrequest.createdDate) >= :fromDate and date(thcrequest.createdDate) <= :toDate) and :isViewAll=true)",
                        { "thcStatusID": thcStatusID, "fromDate": fromDate, "toDate": toDate, "operationID": operationID, "isViewAll": isViewAll })
                    .orWhere("(thcrequest.thcStatusID = :thcStatusID and thcrequest.isActive = 1 and (date(thcrequest.createdDate) >= :fromDate and date(thcrequest.createdDate) <= :toDate) and :isViewAll=true)",
                        { "thcStatusID": thcStatusID, "fromDate": fromDate, "toDate": toDate, "operationID": operationID, "isViewAll": isViewAll })
                    .getMany();
                let rr: ResponseBody<any> = new ResponseBody();
                rr.body = x;
                rr.status = Status.success;
                return await Promise.resolve(rr);
            } catch (err) {
                console.log(err);
                let rr_1: ResponseBody<any> = new ResponseBody();
                rr_1.body = [err];
                rr_1.status = Status.logic_error;
                return await Promise.resolve(rr_1);
            }
        } catch (error) {
            console.log(error)
            resBody.status = Status.server_error
            resBody.body = [error]
            return Promise.resolve(resBody);
        }
    }

    async getThcRequestByBookingID(id: number): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const result = await this.createQueryBuilder("thcrequest")
                .leftJoinAndSelect("thcrequest.thcRequestcarrier", "thcRequestcarrier")
                .leftJoinAndSelect("thcRequestcarrier.serviceItem", "serviceItem")
                .leftJoinAndSelect("serviceItem.coa", "cos")
                .leftJoinAndSelect("thcRequestcarrier.description", "description")
                .leftJoinAndSelect("thcRequestcarrier.container", "thcContainer")

                .where("thcrequest.bookingID = :bookingID and thcrequest.isActive = 1", { bookingID: id })
                .getMany();

            resBody.body = result;
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (error) {
            console.log(error);
            resBody.status = Status.server_error;
            resBody.body = [error];
            return Promise.resolve(resBody);
        }
    }

    /**
     * 
     * @param removeThceRequest
     */
    async removeThceRequest(ID: number) {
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
     * @param getthcEnterBatchReport
     */
    async getthcEnterBatchReport(filter: FilterReportModel) {
        let resBody: ResponseBody<any> = new ResponseBody()

        try {
            return this.query("CALL sp_getthcEnterBatchReport('"
                + filter.fromDate + "', '"
                + filter.toDate + "','"
                + filter.thcStatusID + "','"
                + filter.userOperationID + "','"
                + filter.CKSNFile + "','"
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


    /**
 * 
 * @param getthcExpenseSummaryReport
 */
    async getthcExpenseSummaryReport(filter: FilterReportModel) {
        let resBody: ResponseBody<any> = new ResponseBody()

        try {
            return this.query("CALL sp_getthcSummaryReport('"
                + filter.fromDate + "', '"
                + filter.toDate + "','"
                + filter.thcStatusID + "','"
                + filter.userOperationID + "','"
                + filter.CKSNFile + "','"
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

    /**
     * 
     * @param getthcDepositContainerReport
     */
    async getthcDepositContainerReport(filter: FilterReportModel) {
        let resBody: ResponseBody<any> = new ResponseBody()

        try {
            return this.query("CALL sp_getthcDepositReport('"
                + filter.fromDate + "', '"
                + filter.toDate + "','"
                + filter.thcStatusID + "','"
                + filter.userOperationID + "','"
                + filter.CKSNFile + "','"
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


    /**
     * 
     * @param getThcRequestNotification
     */
    async getThcRequestNotification(modifyDate, operationID, isViewAll): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody()

        try {
            return this.createQueryBuilder("thcrequest")
                .select("thcrequest.CKSNFile")
                .addSelect("thcrequest.ID")
                .addSelect("thcrequest.thcStatusID")
                .addSelect("thcrequest.isEdit")
                .addSelect("thcrequest.lastmodify_by")
                .addSelect("thcrequest.modifyDate")
                .orderBy("thcrequest.modifyDate", "DESC")

                .where("(thcrequest.isActive = 1 and (date(thcrequest.modifyDate) = :modifyDate) and (thcrequest.operationID = :operationID) and :isViewAll=false)",
                    { "modifyDate": modifyDate, "ckoperationID": operationID, "operationID": operationID, "isViewAll": isViewAll })
                .orWhere("(thcrequest.isActive = 1 and (date(thcrequest.modifyDate) = :modifyDate) and :isViewAll=true)",
                    { "modifyDate": modifyDate, "isViewAll": isViewAll })
                .getMany()
                .then(x => {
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


    /**
     * 
     * @param updateNumOfexistThc
     */
    async updateNumOfexistThc(ID, numOfExist): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            return this.update({ ID: ID }, { numOfExist: numOfExist })
                .then(x => {
                    resBody.body = ["Success"]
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

    async updateThcRequestStatus(thcRequest: ThcRequestExpense): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const result = await this.update({ ID: thcRequest.ID },
                {
                    thcStatusID: thcRequest.thcStatusID,
                    approveID: thcRequest.approveID,
                    approveDate: thcRequest.approveDate,
                    completeDate: thcRequest.completeDate,
                    modifyDate: thcRequest.modifyDate,
                    lastmodify_by: thcRequest.lastmodify_by,
                })

            resBody.body = [result];
            resBody.status = Status.success;
            return Promise.resolve(resBody);

        } catch (error) {
            console.log(error);
            resBody.status = Status.server_error;
            resBody.body = [error];
            return Promise.resolve(resBody);
        }
    }

}