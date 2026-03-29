import { ResponseBody } from './responseBody';
import { getConnection } from 'typeorm';
import { Status } from '../../controller/base.controller';
export class ReportRepository {
    //reporting
    getEmptyReport(filter: FilterReportModel): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody()

        try {
            return getConnection().query("CALL sp_getEmptyReport('" +
                filter.fromDate + "', '"
                + filter.toDate + "','"
                + filter.lastUpdate + "','"
                + filter.customerID + "','"
                + filter.userOperationID + "','"
                + filter.bizPartnerID + "','"
                + filter.bookingStatusID + "','"
                + filter.borderID + "','"
                + filter.selectionDate + "','"
                + filter.CKSNFile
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

    getEIRReport(filter: FilterReportModel): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            return getConnection().query("CALL sp_getEIRReport('" +
                filter.fromDate + "', '"
                + filter.toDate + "','"
                + filter.lastUpdate + "','"
                + filter.customerID + "','"
                + filter.userOperationID + "','"
                + filter.bizPartnerID + "','"
                + filter.bookingStatusID + "','"
                + filter.borderID + "','"
                + filter.selectionDate + "','"
                + filter.CKSNFile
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

    getConsoleReport(filter: FilterReportModel): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            return getConnection().query("CALL sp_getConsoleReport('" +
                filter.fromDate + "', '"
                + filter.toDate + "','"
                + filter.lastUpdate + "','"
                + filter.customerID + "','"
                + filter.userOperationID + "','"
                + filter.bizPartnerID + "','"
                + filter.bookingStatusID + "','"
                + filter.borderID + "','"
                + filter.selectionDate + "','"
                + filter.CKSNFile + "','"
                + filter.departmentID + "','"
                + filter.isDepartment + "','"
                + filter.isViewAll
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

    async getExportConsoleReport(filter: FilterReportModel): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const x = await getConnection().query("CALL sp_getExportConsoleReport('" +
                filter.fromDate + "', '"
                + filter.toDate + "','"
                + filter.lastUpdate + "','"
                + filter.customerID + "','"
                + filter.userOperationID + "','"
                + filter.bizPartnerID + "','"
                + filter.bookingStatusID + "','"
                + filter.borderID + "','"
                + filter.selectionDate + "','"
                + filter.CKSNFile + "','"
                + filter.departmentID + "','"
                + filter.isDepartment + "','"
                + filter.isViewAll
                + "');");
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

    async getExportLadenDailyReport(filter: FilterReportModel): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            try {
                const x = await getConnection().query("CALL sp_getExportLadenDailyReport('" +
                    filter.fromDate + "', '"
                    + filter.toDate + "','"
                    + filter.lastUpdate + "','"
                    + filter.customerID + "','"
                    + filter.userOperationID + "','"
                    + filter.bizPartnerID + "','"
                    + filter.bookingStatusID + "','"
                    + filter.borderID + "','"
                    + filter.selectionDate + "','"
                    + filter.CKSNFile + "','"
                    + filter.departmentID + "','"
                    + filter.isDepartment + "','"
                    + filter.isViewAll
                    + "');");
                resBody.body = x[0];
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

}