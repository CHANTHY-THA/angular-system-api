import { DutyTax } from "../entity/duty_tax.entity";
import { EntityRepository, getCustomRepository, Repository } from "typeorm";
import { ResponseBody } from "./responseBody";
import { Status } from "../../controller/base.controller";
import { DutyTaxServiceItemRepository } from './duty_tax_service_item.repository';

@EntityRepository(DutyTax)
export class DutyTaxRequestRepository extends Repository<DutyTax> {

    async saveDutyTaxRequest(dutyTaxRequest: DutyTax) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            let dutyTaxService = dutyTaxRequest.dutyTaxService;
            await getCustomRepository(DutyTaxServiceItemRepository).saveDutyTaxService(dutyTaxService);
            return await this.save(dutyTaxRequest).then(async => {
                resBody.body = ["Success"];
                resBody.status = Status.success;
                return Promise.resolve(resBody);
            })

        } catch (error) {
            resBody.body = [error.message];
            resBody.status = Status.server_error;
            return Promise.resolve(resBody);
        }
    }

    async getDutyTaxRequestList(filter: FilterReportModel) {
        let resBody: ResponseBody<any> = new ResponseBody();
        let dutyTaxStatusReject = Status.dutyTaxStatusID_Reject;
        try {
            const res = await this.createQueryBuilder("dutyTax")
                .innerJoinAndSelect("dutyTax.user", "user")
                .leftJoinAndSelect("dutyTax.dutyTaxStatus", "dutyTaxStatus")
                .leftJoinAndSelect("dutyTax.booking", "booking")
                .leftJoinAndSelect("booking.customer", "customer")
                .leftJoinAndSelect("booking.consignee", "consignee")
                .leftJoinAndSelect("user.group", "group")
                .leftJoinAndSelect("group.department", "department")
                .leftJoinAndSelect("dutyTax.approveBy", "approveBy")

                // cs condition
                .where("((dutyTax.dutyTaxStatusID = :dutyTaxStatusID or dutyTax.dutyTaxStatusID = :dutyTaxStatusReject) and dutyTax.isActive = 1 and dutyTax.userID = :userID and :isViewAll=false)",
                    { "dutyTaxStatusID": filter.statusID, "dutyTaxStatusReject": dutyTaxStatusReject, "userID": filter.userID, "isViewAll": filter.isViewAll })

                .orWhere("(0 = :dutyTaxStatusID and dutyTax.isActive = 1 and dutyTax.userID = :userID and :isViewAll=false)",
                    { "dutyTaxStatusID": filter.statusID, "userID": filter.userID, "isViewAll": filter.isViewAll })

                // view by department
                .orWhere("((dutyTax.dutyTaxStatusID = :dutyTaxStatusID or dutyTax.dutyTaxStatusID = :dutyTaxStatusReject) and dutyTax.isActive = 1 and department.ID = :departmentID and :isDepartment=true)",
                    { "dutyTaxStatusID": filter.statusID, "dutyTaxStatusReject": dutyTaxStatusReject, "departmentID": filter.departmentID, "isDepartment": filter.isDepartment })

                .orWhere("(:dutyTaxStatusID = 0 and dutyTax.isActive = 1 and department.ID = :departmentID and :isDepartment=true)",
                    { "dutyTaxStatusID": filter.statusID, "departmentID": filter.departmentID, "isDepartment": filter.isDepartment })

                // Mm or Ac condition
                .orWhere("(:dutyTaxStatusID=0 and dutyTax.isActive = 1 and :isViewAll=true)",
                    { "dutyTaxStatusID": filter.statusID, "isViewAll": filter.isViewAll })

                .orWhere("(dutyTax.dutyTaxStatusID = :dutyTaxStatusID and dutyTax.isActive = 1 and :isViewAll=true)",
                    { "dutyTaxStatusID": filter.statusID, "isViewAll": filter.isViewAll })
                .getMany();

            resBody.body = res;
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }

    async getCountDutyTaxRequest(filter: FilterReportModel) {
        let resBody: ResponseBody<any> = new ResponseBody();
        let dutyTaxStatusReject = Status.dutyTaxStatusID_Reject;
        try {
            const res = await this.createQueryBuilder("dutyTax")
                .innerJoinAndSelect("dutyTax.user", "user")
                .leftJoinAndSelect("user.group", "group")
                .leftJoinAndSelect("group.department", "department")

                // cs condition
                .where("((dutyTax.dutyTaxStatusID = :dutyTaxStatusID or dutyTax.dutyTaxStatusID = :dutyTaxStatusReject) and dutyTax.isActive = 1 and dutyTax.userID = :userID and :isViewAll=false)",
                    { "dutyTaxStatusID": filter.statusID, "dutyTaxStatusReject": dutyTaxStatusReject, "userID": filter.userID, "isViewAll": filter.isViewAll })

                .orWhere("(0 = :dutyTaxStatusID and dutyTax.isActive = 1 and dutyTax.userID = :userID and :isViewAll=false)",
                    { "dutyTaxStatusID": filter.statusID, "userID": filter.userID, "isViewAll": filter.isViewAll })

                // view by department
                .orWhere("((dutyTax.dutyTaxStatusID = :dutyTaxStatusID or dutyTax.dutyTaxStatusID = :dutyTaxStatusReject) and dutyTax.isActive = 1 and department.ID = :departmentID and :isDepartment=true)",
                    { "dutyTaxStatusID": filter.statusID, "dutyTaxStatusReject": dutyTaxStatusReject, "departmentID": filter.departmentID, "isDepartment": filter.isDepartment })

                .orWhere("(:dutyTaxStatusID = 0 and dutyTax.isActive = 1 and department.ID = :departmentID and :isDepartment=true)",
                    { "dutyTaxStatusID": filter.statusID, "departmentID": filter.departmentID, "isDepartment": filter.isDepartment })

                // Mm or Ac condition
                .orWhere("(:dutyTaxStatusID=0 and dutyTax.isActive = 1 and :isViewAll=true)",
                    { "dutyTaxStatusID": filter.statusID, "isViewAll": filter.isViewAll })

                .orWhere("(dutyTax.dutyTaxStatusID = :dutyTaxStatusID and dutyTax.isActive = 1 and :isViewAll=true)",
                    { "dutyTaxStatusID": filter.statusID, "isViewAll": filter.isViewAll })
                .getCount();

            resBody.body = [res];
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }

    async getDutyTaxByID(id: number) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const dutyTax = await this.createQueryBuilder("dutyTax")
                .innerJoinAndSelect("dutyTax.user", "user")
                .leftJoinAndSelect("dutyTax.dutyTaxStatus", "dutyTaxStatus")
                .leftJoinAndSelect("dutyTax.booking", "booking")
                .leftJoinAndSelect("booking.fileType", "fileType")
                .leftJoinAndSelect("booking.customer", "customer")
                .leftJoinAndSelect("booking.consignee", "consignee")
                .leftJoinAndSelect("booking.pod", "pod")
                .leftJoinAndSelect("dutyTax.clearancePort", "clearancePort")
                .leftJoinAndSelect("dutyTax.dutyTaxService", "dutyTaxService")
                .leftJoinAndSelect("dutyTaxService.serviceItem", "serviceItem")

                .where("dutyTax.ID = :ID and dutyTax.isActive = 1", { ID: id })
                .addOrderBy("dutyTaxService.ID", "ASC")
                .getOne();

            resBody.body = [dutyTax];
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }

    async getDutyTaxByBookingID(bookingID: number) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const dutyTax = await this.createQueryBuilder("dutyTax")
                .innerJoinAndSelect("dutyTax.user", "user")
                .leftJoinAndSelect("dutyTax.dutyTaxStatus", "dutyTaxStatus")
                .leftJoinAndSelect("dutyTax.booking", "booking")
                .leftJoinAndSelect("booking.fileType", "fileType")
                // .leftJoinAndSelect("booking.customer", "customer")
                // .leftJoinAndSelect("booking.consignee", "consignee")
                // .leftJoinAndSelect("booking.pod", "pod")
                // .leftJoinAndSelect("dutyTax.clearancePort", "clearancePort")
                .leftJoinAndSelect("dutyTax.dutyTaxService", "dutyTaxService")
                .leftJoinAndSelect("dutyTaxService.serviceItem", "serviceItem")
                .leftJoinAndSelect("serviceItem.coa", "coa")

                .where("dutyTax.bookingID = :bookingID and dutyTax.isActive = 1", { bookingID: bookingID })
                .getMany();

            resBody.body = dutyTax;
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }

    async removeDutyTaxByID(id: number) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            await this.update({ ID: id }, { isActive: false })
            resBody.body = [Status.success];
            resBody.status = Status.success;
            return Promise.resolve(resBody);
        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }

    async getDutyTaxRequestByFile(filter: FilterReportModel) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const dutyTax = await this.createQueryBuilder("dutyTax")
                .innerJoinAndSelect("dutyTax.user", "user")
                .leftJoinAndSelect("dutyTax.approveBy", "approveBy")
                .leftJoinAndSelect("dutyTax.dutyTaxStatus", "dutyTaxStatus")
                .leftJoinAndSelect("dutyTax.booking", "booking")
                .leftJoinAndSelect("booking.customer", "customer")
                .leftJoinAndSelect("booking.consignee", "consignee")
                .take(Number(process.env.limit_size))

                .where("(dutyTax.CKSNFile like :CKSNFile and dutyTax.isActive = 1 and dutyTax.userID = :userID)",
                    { "CKSNFile": '%' + filter.CKSNFile + '%', "userID": filter.userID })

                .orWhere("(dutyTax.CKSNFile like :CKSNFile and dutyTax.isActive = 1)",
                    { "CKSNFile": '%' + filter.CKSNFile + '%', "userID": filter.userID })

                .getMany();
            resBody.body = dutyTax;
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }

    async updateDutyTaxRequest(dutyTax: DutyTax) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            await this.update({ ID: dutyTax.ID }, {
                dutyTaxStatusID: dutyTax.dutyTaxStatusID,
                modify_by: dutyTax.modify_by,
                modify_date: dutyTax.modify_date,
                approveID: dutyTax.approveID,
                approve_date: dutyTax.approve_date
            })

            resBody.body = ["Success"];
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }

    async getDutyTaxRequestByFilter(filter: FilterReportModel) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const dutyTax = await this.createQueryBuilder("dutyTax")
                .innerJoinAndSelect("dutyTax.user", "user")
                .leftJoinAndSelect("dutyTax.approveBy", "approveBy")
                .leftJoinAndSelect("dutyTax.dutyTaxStatus", "dutyTaxStatus")
                .leftJoinAndSelect("dutyTax.booking", "booking")
                .leftJoinAndSelect("booking.customer", "customer")
                .leftJoinAndSelect("booking.consignee", "consignee")
                .leftJoinAndSelect("user.group", "group")
                .leftJoinAndSelect("group.department", "department")

                // user
                .where("(dutyTax.dutyTaxStatusID = :dutyTaxStatusID and dutyTax.isActive = 1 and (date(dutyTax.created_date) >= :fromDate and date(dutyTax.created_date) <= :toDate) and dutyTax.userID = :userID and :isViewAll=false)",
                    { "dutyTaxStatusID": filter.statusID, "fromDate": filter.fromDate, "toDate": filter.toDate, "userID": filter.userID, "isViewAll": filter.isViewAll })

                .orWhere("(0 = :dutyTaxStatusID and dutyTax.isActive = 1 and (date(dutyTax.created_date) >= :fromDate and date(dutyTax.created_date) <= :toDate) and dutyTax.userID = :userID and :isViewAll=false)",
                    { "dutyTaxStatusID": filter.statusID, "fromDate": filter.fromDate, "toDate": filter.toDate, "userID": filter.userID, "isViewAll": filter.isViewAll })

                .orWhere("(dutyTax.dutyTaxStatusID = :dutyTaxStatusID and dutyTax.isActive = 1 and (date(dutyTax.created_date) >= :fromDate and date(dutyTax.created_date) <= :toDate) and :isViewAll=true)",
                    { "dutyTaxStatusID": filter.statusID, "fromDate": filter.fromDate, "toDate": filter.toDate, "isViewAll": filter.isViewAll })

                .orWhere("(0 = :dutyTaxStatusID and dutyTax.isActive = 1 and (date(dutyTax.created_date) >= :fromDate and date(dutyTax.created_date) <= :toDate) and :isViewAll=true)",
                    { "dutyTaxStatusID": filter.statusID, "fromDate": filter.fromDate, "toDate": filter.toDate, "isViewAll": filter.isViewAll })

                .getMany();
            resBody.body = dutyTax;
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }

    async getCountDutyTaxRequestByFilter(filter: FilterReportModel) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const res = await this.createQueryBuilder("dutyTax")
                .innerJoinAndSelect("dutyTax.user", "user")
                .leftJoinAndSelect("user.group", "group")
                .leftJoinAndSelect("group.department", "department")

                // user
                .where("(dutyTax.dutyTaxStatusID = :dutyTaxStatusID and dutyTax.isActive = 1 and (date(dutyTax.created_date) >= :fromDate and date(dutyTax.created_date) <= :toDate) and dutyTax.userID = :userID and :isViewAll=false)",
                    { "dutyTaxStatusID": filter.statusID, "fromDate": filter.fromDate, "toDate": filter.toDate, "userID": filter.userID, "isViewAll": filter.isViewAll })

                .orWhere("(0 = :dutyTaxStatusID and dutyTax.isActive = 1 and (date(dutyTax.created_date) >= :fromDate and date(dutyTax.created_date) <= :toDate) and dutyTax.userID = :userID and :isViewAll=false)",
                    { "dutyTaxStatusID": filter.statusID, "fromDate": filter.fromDate, "toDate": filter.toDate, "userID": filter.userID, "isViewAll": filter.isViewAll })

                .orWhere("(dutyTax.dutyTaxStatusID = :dutyTaxStatusID and dutyTax.isActive = 1 and (date(dutyTax.created_date) >= :fromDate and date(dutyTax.created_date) <= :toDate) and :isViewAll=true)",
                    { "dutyTaxStatusID": filter.statusID, "fromDate": filter.fromDate, "toDate": filter.toDate, "isViewAll": filter.isViewAll })

                .orWhere("(0 = :dutyTaxStatusID and dutyTax.isActive = 1 and (date(dutyTax.created_date) >= :fromDate and date(dutyTax.created_date) <= :toDate) and :isViewAll=true)",
                    { "dutyTaxStatusID": filter.statusID, "fromDate": filter.fromDate, "toDate": filter.toDate, "isViewAll": filter.isViewAll })

                .getCount();
            resBody.body = [res];
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }

    async getSummaryDutyTaxReport(filter: FilterReportModel): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            try {
                const x = await this.query("CALL sp_getSummaryDutyTaxReport('" +
                    filter.fromDate + "', '"
                    + filter.toDate + "','"
                    + filter.customerID + "','"
                    + filter.userID + "','"
                    + filter.dutyTaxStatusID + "','"
                    + filter.selectionDate + "','"
                    + filter.CKSNFile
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

    async getDutyTaxReport(filter: FilterReportModel): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            try {
                const x = await this.query("CALL sp_getDutyTaxReport('" +
                    filter.fromDate + "', '"
                    + filter.toDate + "','"
                    + filter.customerID + "','"
                    + filter.userID + "','"
                    + filter.dutyTaxStatusID + "','"
                    + filter.selectionDate + "','"
                    + filter.CKSNFile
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