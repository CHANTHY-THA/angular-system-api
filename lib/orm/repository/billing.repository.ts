import { EntityRepository, Repository, getCustomRepository } from 'typeorm';
import { ResponseBody } from './responseBody';
import { Status } from '../../controller/base.controller';
import { Billing } from '../entity/billing.entity';
import { BillingCodeRepository } from './billing.code.repository';
import { BillingRateServiceRepository } from './billing_rate_service.repository';
import { BookingRepository } from './booking.repository';
import { BillingSubBookingRepository } from './billing_sub_booking.repository';
import { MailRepository } from './mail.repository';
import { EmailModel } from '../../model/EmailModel';
import { PreDefinedFieldRepository } from './preDefined.repository';

@EntityRepository(Billing)
export class BillingRequestRepository extends Repository<Billing> {

    async saveBillingRequest(billing: Billing) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            let subBooking = billing.subBooking;
            await getCustomRepository(BillingSubBookingRepository).saveSubBooking(subBooking);
            billing.subBooking = subBooking;
            let rateService = billing.rateService;
            await getCustomRepository(BillingRateServiceRepository).saveRateService(rateService);
            billing.rateService = rateService;

            //generate invoice number
            if (!this.hasNumber(billing.invoiceNumber)) {
                return await getCustomRepository(BillingCodeRepository).findOne({ billingTypeID: billing.billingTypeID }).then(async res => {
                    let code = "0000";
                    let blank = "";

                    // get year
                    let year = new Date().getFullYear().toString();
                    let current_invoice_year = new Date(res.current_invoice_date.toString()).getFullYear();

                    // get month
                    let month = (new Date().getMonth() + 1).toString().padStart(2, "0");
                    let current_invoice_month = new Date(res.current_invoice_date.toString()).getMonth() + 1;

                    // get old code
                    let number_old = Number(res.value.toString());

                    // get new Invoice number
                    let invoice_old = res.value.toString().substring(0, res.value.toString().length - number_old.toString().length) + number_old;

                    // back up & reset invoice code by monthly
                    if (billing.billingType.code == 1) {
                        // count number
                        if (Number(month) - current_invoice_month !== 0) {
                            res.back_up_value = invoice_old;
                            res.value = code;
                            res.current_invoice_date = new Date();
                            number_old = Number(code);
                        }
                    } else {
                        // reset invoice code by yearly
                        if (Number(year) - current_invoice_year !== 0) {
                            res.back_up_value = invoice_old;
                            res.value = code;
                            res.current_invoice_date = new Date();
                            number_old = Number(code);
                        }
                    }

                    // Increment and save new Invoice code for next use
                    let nextNumber = number_old + 1;
                    res.value = res.value.toString().substring(0, res.value.toString().length - nextNumber.toString().length) + nextNumber;
                    // generate invoice number in billing using current value
                    let newInvoice = res.value.toString().substring(0, res.value.toString().length - nextNumber.toString().length) + nextNumber;

                    // Generate invoice number in billing
                    if (billing.billingStatusID == Status.billingStatusID_Submit || billing.billingStatusID == Status.billingStatusID_Approve) {
                        if (billing.billingType.code == 1) {
                            billing.invoiceNumber = billing.invoiceNumber + year.substring(2, 4) + month + newInvoice; // ex format DE24010001
                        } else {
                            billing.invoiceNumber = billing.invoiceNumber + year.substring(2, 4) + "-" + newInvoice; // ex format CKS24-0001 
                        }
                    } else {
                        billing.invoiceNumber = blank;
                    }

                    // Save billing request
                    return await this.save(billing).then(async response => {
                        if (billing.billingStatusID == Status.billingStatusID_Submit || billing.billingStatusID == Status.billingStatusID_Approve) {
                            await getCustomRepository(BillingCodeRepository).save(res);
                            // move booking status to Done
                            await getCustomRepository(BookingRepository).updateBookingStatus(billing.bookingID, 37);
                        }
                        resBody.body = [response];
                        resBody.status = Status.success
                        return Promise.resolve(resBody)
                    }).catch(error => {
                        resBody.body = [error.message]
                        resBody.status = Status.logic_error
                        return Promise.resolve(resBody)
                    })
                })

            } else {
                return await this.save(billing).then(async response => {
                    resBody.body = [response];
                    resBody.status = Status.success;
                    return Promise.resolve(resBody);
                })
                    .catch(error => {
                        resBody.body = [error.message]
                        resBody.status = Status.logic_error
                        return Promise.resolve(resBody)
                    })
            }
        } catch (error) {
            resBody.body = [error.message]
            resBody.status = Status.server_error
            return Promise.resolve(resBody)
        }
    }

    // check if contain number
    hasNumber(myString: any) {
        return /\d/.test(myString);
    }

    async getBillingInvoice(billing: Billing) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            if (!this.hasNumber(billing.invoiceNumber)) {
                return await getCustomRepository(BillingCodeRepository).findOne({ billingTypeID: billing.billingTypeID }).then(async res => {
                    let code = "0000";

                    // get year
                    let year = new Date().getFullYear().toString();
                    let current_invoice_year = new Date(res.current_invoice_date.toString()).getFullYear();

                    // get month
                    let month = (new Date().getMonth() + 1).toString().padStart(2, "0");
                    let current_invoice_month = new Date(res.current_invoice_date.toString()).getMonth() + 1;

                    // get old code
                    let number_old = Number(res.value.toString());

                    // get new Invoice number
                    let invoice_old = res.value.toString().substring(0, res.value.toString().length - number_old.toString().length) + number_old;

                    // reset invoice code by monthly
                    if (billing.billingType.code == 1) {
                        // count number
                        if (Number(month) - current_invoice_month !== 0) {
                            res.back_up_value = invoice_old;
                            res.value = code;
                            res.current_invoice_date = new Date();
                        }

                    } else {
                        // reset invoice code by yearly
                        if (Number(year) - current_invoice_year !== 0) {
                            res.back_up_value = invoice_old;
                            res.value = code;
                            res.current_invoice_date = new Date();
                        }
                    }

                    // get new code
                    let number = Number(res.value.toString()) + 1;
                    // get new Invoice number
                    let newInvoice = res.value.toString().substring(0, res.value.toString().length - number.toString().length) + number;
                    // save new Invoice code 
                    res.value = newInvoice;

                    if (billing.billingType.code == 1) {
                        billing.invoiceNumber = billing.invoiceNumber + year.substring(2, 4) + month + newInvoice; // ex format DE24010001
                    } else {
                        billing.invoiceNumber = billing.invoiceNumber + year.substring(2, 4) + "-" + newInvoice; // ex format CKS24-0001 
                    }

                    return await getCustomRepository(BillingCodeRepository).save(res).then(async () => {
                        await this.updateBillingInvoice(billing);
                        await getCustomRepository(BookingRepository).updateBookingStatus(billing.bookingID, 37);
                        resBody.body = [billing];
                        resBody.status = Status.success
                        return Promise.resolve(resBody)
                    })
                        .catch(error => {
                            resBody.body = [error.message]
                            resBody.status = Status.logic_error
                            return Promise.resolve(resBody)
                        })
                })

            } else {
                resBody.body = ["Invoice Number is not null"];
                resBody.status = Status.logic_error
                return Promise.resolve(resBody)
            }

        } catch (error) {
            resBody.body = [error.message]
            resBody.status = Status.server_error
            return Promise.resolve(resBody)
        }
    }

    async getBillingPreviousMonthInvoice(billing: Billing): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            if (!this.hasNumber(billing.invoiceNumber)) {
                return await getCustomRepository(BillingCodeRepository).findOne({ billingTypeID: billing.billingTypeID }).then(async res => {
                    // get year
                    let year = new Date(billing.billing_date.toString()).getFullYear();

                    // get billing month
                    let month = (new Date(billing.billing_date.toString()).getMonth() + 1).toString().padStart(2, "0");

                    // get new code
                    let number = Number(res.back_up_value.toString()) + 1;

                    // get new Invoice number
                    let newInvoice = res.back_up_value.toString().substring(0, res.back_up_value.toString().length - number.toString().length) + number;

                    // save new Invoice code 
                    res.back_up_value = newInvoice;

                    // format billing invoice (DE24010001, CRN)
                    billing.invoiceNumber = billing.billingType.type + year.toString().substring(2, 4) + month + newInvoice;

                    return await getCustomRepository(BillingCodeRepository).save(res).then(async () => {
                        await this.updateBillingInvoice(billing);
                        resBody.body = [billing];
                        resBody.status = Status.success;
                        return Promise.resolve(resBody);
                    })
                        .catch(error => {
                            resBody.body = [error.message];
                            resBody.status = Status.logic_error;
                            return Promise.resolve(resBody);
                        })
                })

            } else {
                resBody.body = ["Invoice Number is not null"];
                resBody.status = Status.logic_error
                return Promise.resolve(resBody)
            }

        } catch (error) {
            resBody.body = [error.message]
            resBody.status = Status.server_error
            return Promise.resolve(resBody)
        }
    }

    async updateBillingInvoice(billing: Billing): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            await this.update({ ID: billing.ID }, {
                invoiceNumber: billing.invoiceNumber,
                invoice_date: billing.invoice_date,
                billing_date: billing.billing_date,
                due_date: billing.due_date,
                modify_date: billing.modify_date,
                exchangeRate: billing.exchangeRate,
                lastmodify_by: billing.lastmodify_by
            });
            resBody.body = [Status.success];
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            let rr: ResponseBody<any> = new ResponseBody();
            rr.body = [err];
            rr.status = Status.logic_error;
            return await Promise.resolve(rr);
        }
    }

    async getBillingRequestList(pageIndex: number, pageSize: number, billingStatusID: any, fromDate: any, toDate: any, operationID: any, groupID: any, departmentID: any, isDepartment: any, isViewAll: any): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        let billingStatusReject = Status.billingStatusID_Reject;
        try {
            const result = await this.createQueryBuilder("billing")
                .innerJoinAndSelect("billing.operation", "operation")
                .leftJoinAndSelect("billing.approveby", "approveby")
                .leftJoinAndSelect("billing.billingTo", "billingTo")
                .leftJoinAndSelect("billing.booking", "booking")
                .leftJoinAndSelect("booking.mode", "mode")
                .leftJoinAndSelect("booking.consignee", "consignee")
                .leftJoinAndSelect("booking.shipperExporterSeller", "shipperExporterSeller")
                .leftJoinAndSelect("billing.billingStatus", "billingStatus")
                .leftJoinAndSelect("operation.group", "group")
                .leftJoinAndSelect("group.department", "department")
                .leftJoinAndSelect("billing.bkUser", "bkUser")
                .leftJoinAndSelect("booking.operation", "bkOperation")

                .orderBy("billing.modify_date", "DESC")
                .skip(pageIndex)
                .take(pageSize)

                // cs condition
                .where("((billing.billingStatusID = :billingStatusID or billing.billingStatusID = :billingStatusReject) and billing.isActive = 1 and (billing.operationID = :operationID or billing.bkUserID = :bkUserID) and :isViewAll=false)",
                    { "billingStatusID": billingStatusID, "billingStatusReject": billingStatusReject, "operationID": operationID, "bkUserID": operationID, "isViewAll": isViewAll })

                .orWhere("(0 = :billingStatusID and billing.isActive = 1 and (billing.operationID = :operationID or billing.bkUserID = :bkUserID) and :isViewAll=false)",
                    { "billingStatusID": billingStatusID, "operationID": operationID, "bkUserID": operationID, "isViewAll": isViewAll })

                // view by department
                .orWhere("((billing.billingStatusID = :billingStatusID or billing.billingStatusID = :billingStatusReject) and billing.isActive = 1 and department.ID = :departmentID and :isDepartment=true)",
                    { "billingStatusID": billingStatusID, "billingStatusReject": billingStatusReject, "departmentID": departmentID, "isDepartment": isDepartment })

                .orWhere("(:billingStatusID = 0 and billing.isActive = 1 and department.ID = :departmentID and :isDepartment=true)",
                    { "billingStatusID": billingStatusID, "departmentID": departmentID, "isDepartment": isDepartment })

                // Mm or Ac condition
                .orWhere("(:billingStatusID=0 and billing.isActive = 1 and :isViewAll=true)",
                    { "billingStatusID": billingStatusID, "isViewAll": isViewAll })

                .orWhere("(billing.billingStatusID = :billingStatusID and billing.isActive = 1 and :isViewAll=true)",
                    { "billingStatusID": billingStatusID, "isViewAll": isViewAll })

                .getManyAndCount();
            resBody.body = [{ data: result[0], total: result[1] }];
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }

    async getBillingRequestByID(ID: number): Promise<any> {
        const resBody = new ResponseBody<any>();
        try {
            const result = await this.createQueryBuilder("billing")
                .innerJoinAndSelect("billing.operation", "operation")
                .leftJoinAndSelect("billing.booking", "booking")
                .leftJoinAndSelect("booking.fileType", "fileType")
                .leftJoinAndSelect("billing.billingTo", "billingTo")
                .leftJoinAndSelect("billingTo.mandatoryData", "billingTo.mandatoryData")
                .leftJoinAndSelect("billing.approveby", "approveby")
                .leftJoinAndSelect("booking.customer", "customer")
                .leftJoinAndSelect("booking.shipperExporterSeller", "shipperExporterSeller")
                .leftJoinAndSelect("booking.consignee", "consignee")
                .leftJoinAndSelect("booking.mode", "mode")
                .leftJoinAndSelect("booking.pol", "pol")
                .leftJoinAndSelect("booking.pod", "pod")
                .leftJoinAndSelect("booking.incoterm", "incoterm")
                .leftJoinAndSelect("booking.border", "border")
                .leftJoinAndSelect("billing.billingStatus", "billingStatus")
                .leftJoinAndSelect("billing.billingType", "billingType")
                .leftJoinAndSelect("billing.rateService", "rateService")
                .leftJoinAndSelect("rateService.ratesBilling", "ratesBilling")
                .leftJoinAndSelect("rateService.serviceContainer", "serviceContainer", "serviceContainer.isActive = 1")
                .leftJoinAndSelect("serviceContainer.container", "serviceContainerDetail")
                .leftJoinAndSelect("billing.bankAccount", "bankAccount")
                .leftJoinAndSelect("billing.formatType", "formatType")
                .leftJoinAndSelect("booking.container", "container")
                .leftJoinAndSelect("container.quantityUnitType", "quantityUnitType")
                .leftJoinAndSelect("container.gwUnitType", "gwUnitType")
                .leftJoinAndSelect("container.cbmUnitType", "cbmUnitType")
                .leftJoinAndSelect("container.multiDelivery", "multiDelivery")
                .leftJoinAndSelect("billing.subBooking", "subBooking")
                .leftJoinAndSelect("subBooking.billing_SubBooking", "billing_SubBooking")
                .leftJoinAndSelect("booking.dutyTax", "dutyTax")
                .leftJoinAndSelect("dutyTax.dutyTaxService", "dutyTaxService")

                .where("billing.ID=:ID and billing.isActive=1", { ID: ID })
                .orderBy("rateService.sortOrder", "ASC")
                .addOrderBy("rateService.ID", "ASC")
                .getOne()

            resBody.status = Status.success;
            resBody.body = [result];
            return resBody;

        } catch (error) {
            resBody.status = Status.logic_error;
            resBody.body = [error.message];
            return resBody;
        }
    }

    async getBillingRequestByIDs(ids: number[]): Promise<any> {
        const resBody = new ResponseBody<any>();
        try {
            const result = await this.createQueryBuilder("billing")
                .innerJoinAndSelect("billing.operation", "operation")
                .leftJoinAndSelect("billing.booking", "booking")
                .leftJoinAndSelect("booking.fileType", "fileType")
                .leftJoinAndSelect("billing.billingTo", "billingTo")
                .leftJoinAndSelect("billingTo.mandatoryData", "billingTo.mandatoryData")
                .leftJoinAndSelect("billing.approveby", "approveby")
                .leftJoinAndSelect("booking.customer", "customer")
                .leftJoinAndSelect("booking.shipperExporterSeller", "shipperExporterSeller")
                .leftJoinAndSelect("booking.consignee", "consignee")
                .leftJoinAndSelect("booking.mode", "mode")
                .leftJoinAndSelect("booking.pol", "pol")
                .leftJoinAndSelect("booking.pod", "pod")
                .leftJoinAndSelect("booking.incoterm", "incoterm")
                .leftJoinAndSelect("booking.border", "border")
                .leftJoinAndSelect("billing.billingStatus", "billingStatus")
                .leftJoinAndSelect("billing.billingType", "billingType")
                .leftJoinAndSelect("billing.rateService", "rateService")
                .leftJoinAndSelect("rateService.ratesBilling", "ratesBilling")
                .leftJoinAndSelect("rateService.serviceContainer", "serviceContainer", "serviceContainer.isActive = 1")
                .leftJoinAndSelect("serviceContainer.container", "serviceContainerDetail")
                .leftJoinAndSelect("billing.bankAccount", "bankAccount")
                .leftJoinAndSelect("billing.formatType", "formatType")
                .leftJoinAndSelect("booking.container", "container")
                .leftJoinAndSelect("container.quantityUnitType", "quantityUnitType")
                .leftJoinAndSelect("container.gwUnitType", "gwUnitType")
                .leftJoinAndSelect("container.cbmUnitType", "cbmUnitType")
                .leftJoinAndSelect("container.multiDelivery", "multiDelivery")
                .leftJoinAndSelect("billing.subBooking", "subBooking")
                .leftJoinAndSelect("subBooking.billing_SubBooking", "billing_SubBooking")
                .leftJoinAndSelect("booking.dutyTax", "dutyTax")
                .leftJoinAndSelect("dutyTax.dutyTaxService", "dutyTaxService")
                .where("billing.ID IN (:...ids) AND billing.isActive = 1", { ids })
                .orderBy("rateService.sortOrder", "ASC")
                .addOrderBy("rateService.ID", "ASC")
                .getMany();

            resBody.status = Status.success;
            resBody.body = result;
            return resBody;

        } catch (error) {
            resBody.status = Status.logic_error;
            resBody.body = [error.message];
            return resBody;
        }
    }

    async getBillingRequestByBookingID(ID: number): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const result = await this.createQueryBuilder("billing")
                .innerJoinAndSelect("billing.operation", "operation")
                .leftJoinAndSelect("billing.booking", "booking")
                .leftJoinAndSelect("booking.fileType", "fileType")
                .leftJoinAndSelect("billing.billingTo", "billingTo")
                .leftJoinAndSelect("billingTo.mandatoryData", "billingTo.mandatoryData")
                .leftJoinAndSelect("billing.approveby", "approveby")
                .leftJoinAndSelect("booking.customer", "customer")
                .leftJoinAndSelect("booking.shipperExporterSeller", "shipperExporterSeller")
                .leftJoinAndSelect("booking.consignee", "consignee")
                .leftJoinAndSelect("booking.mode", "mode")
                .leftJoinAndSelect("booking.pol", "pol")
                .leftJoinAndSelect("booking.pod", "pod")
                .leftJoinAndSelect("booking.incoterm", "incoterm")
                .leftJoinAndSelect("booking.border", "border")
                .leftJoinAndSelect("billing.billingStatus", "billingStatus")
                .leftJoinAndSelect("billing.billingType", "billingType")
                .leftJoinAndSelect("billing.rateService", "rateService")
                .leftJoinAndSelect("rateService.ratesBilling", "ratesBilling")
                .leftJoinAndSelect("billing.bankAccount", "bankAccount")
                .leftJoinAndSelect("billing.formatType", "formatType")
                .leftJoinAndSelect("booking.container", "container")
                .leftJoinAndSelect("container.quantityUnitType", "quantityUnitType")
                .leftJoinAndSelect("container.gwUnitType", "gwUnitType")
                .leftJoinAndSelect("container.cbmUnitType", "cbmUnitType")
                .leftJoinAndSelect("container.multiDelivery", "multiDelivery")
                .leftJoinAndSelect("billing.subBooking", "subBooking")
                .leftJoinAndSelect("subBooking.billing_SubBooking", "billing_SubBooking")
                .leftJoinAndSelect("booking.dutyTax", "dutyTax")
                .leftJoinAndSelect("dutyTax.dutyTaxService", "dutyTaxService")

                .where("billing.bookingID=:ID and billing.isActive=1", { ID: ID })
                .orderBy("rateService.ID", "ASC")
                .getMany()

            resBody.body = result;
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (error) {
            console.log(error);
            resBody.status = Status.logic_error;
            resBody.body = [error];
            return Promise.resolve(resBody);
        }
    }

    getBillingRequestByFilter(pageIndex: number, pageSize: number, billingStatusID: any, fromDate: any, toDate: any, operationID: any, groupID: any, departmentID: any, isDepartment: any, isViewAll: any, selectionDate: string, customerID: any): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();

        const dateColumnMap: Record<string, string> = {
            create_date:   'billing.createdDate',
            billing_date:  'billing.billing_date',
            submit_date:   'billing.submitDate',
            approve_date:  'billing.approve_date',
            complete_date: 'billing.complete_date',
        };

        const d = dateColumnMap[selectionDate];
        if (!d) {
            resBody.status = Status.logic_error;
            resBody.body = [`Unknown selectionDate: ${selectionDate}`];
            return Promise.resolve(resBody);
        }

        const p = {
            billingStatusID, customerID, fromDate, toDate,
            operationID, bkUserID: operationID,
            isViewAll, departmentID, isDepartment,
        };

        try {
            return this.createQueryBuilder("billing")
                .innerJoinAndSelect("billing.operation", "operation")
                .leftJoinAndSelect("billing.approveby", "approveby")
                .leftJoinAndSelect("billing.billingTo", "billingTo")
                .leftJoinAndSelect("billing.booking", "booking")
                .leftJoinAndSelect("booking.mode", "mode")
                .leftJoinAndSelect("booking.consignee", "consignee")
                .leftJoinAndSelect("booking.shipperExporterSeller", "shipperExporterSeller")
                .leftJoinAndSelect("billing.billingStatus", "billingStatus")
                .leftJoinAndSelect("operation.group", "group")
                .leftJoinAndSelect("group.department", "department")
                .leftJoinAndSelect("billing.bkUser", "bkUser")
                .leftJoinAndSelect("booking.operation", "bkOperation")

                .orderBy("billing.modify_date", "DESC")
                .skip(pageIndex)
                .take(pageSize)

                // operation — own records
                .where   (`(billing.billingStatusID = :billingStatusID and billing.customerID = :customerID and billing.isActive = 1 and (date(${d}) >= :fromDate and date(${d}) <= :toDate) and (billing.operationID = :operationID or billing.bkUserID = :bkUserID) and :isViewAll=false)`, p)
                .orWhere (`(0 = :billingStatusID and billing.customerID = :customerID and billing.isActive = 1 and (date(${d}) >= :fromDate and date(${d}) <= :toDate) and (billing.operationID = :operationID or billing.bkUserID = :bkUserID) and :isViewAll=false)`, p)
                .orWhere (`(billing.billingStatusID = :billingStatusID and :customerID=0 and billing.isActive = 1 and (date(${d}) >= :fromDate and date(${d}) <= :toDate) and (billing.operationID = :operationID or billing.bkUserID = :bkUserID) and :isViewAll=false)`, p)
                .orWhere (`(0 = :billingStatusID and :customerID=0 and billing.isActive = 1 and (date(${d}) >= :fromDate and date(${d}) <= :toDate) and (billing.operationID = :operationID or billing.bkUserID = :bkUserID) and :isViewAll=false)`, p)

                // View by department
                .orWhere (`(billing.billingStatusID = :billingStatusID and billing.customerID = :customerID and billing.isActive = 1 and (date(${d}) >= :fromDate and date(${d}) <= :toDate) and department.ID = :departmentID and (billing.operationID = :operationID and :isDepartment=true))`, p)
                .orWhere (`(:billingStatusID=0 and billing.customerID = :customerID and billing.isActive = 1 and (date(${d}) >= :fromDate and date(${d}) <= :toDate) and department.ID = :departmentID and (billing.operationID = :operationID and :isDepartment=true))`, p)
                .orWhere (`(billing.billingStatusID = :billingStatusID and :customerID=0 and billing.isActive = 1 and (date(${d}) >= :fromDate and date(${d}) <= :toDate) and department.ID = :departmentID and (billing.operationID = :operationID and :isDepartment=true))`, p)
                .orWhere (`(billing.billingStatusID = :billingStatusID and billing.customerID = :customerID and billing.isActive = 1 and (date(${d}) >= :fromDate and date(${d}) <= :toDate) and department.ID = :departmentID and (:operationID=0 and :isDepartment=true))`, p)
                .orWhere (`(billing.billingStatusID = :billingStatusID and :customerID=0 and billing.isActive = 1 and (date(${d}) >= :fromDate and date(${d}) <= :toDate) and department.ID = :departmentID and (:operationID=0 and :isDepartment=true))`, p)
                .orWhere (`(:billingStatusID=0 and :customerID=0 and billing.isActive = 1 and (date(${d}) >= :fromDate and date(${d}) <= :toDate) and department.ID = :departmentID and (:operationID=0 and :isDepartment=true))`, p)

                // Team leader, Management, Accounting
                .orWhere (`(billing.billingStatusID = :billingStatusID and billing.customerID = :customerID and billing.isActive = 1 and (date(${d}) >= :fromDate and date(${d}) <= :toDate) and (billing.operationID = :operationID and :isViewAll=true))`, p)
                .orWhere (`(:billingStatusID=0 and billing.customerID = :customerID and billing.isActive = 1 and (date(${d}) >= :fromDate and date(${d}) <= :toDate) and (billing.operationID = :operationID and :isViewAll=true))`, p)
                .orWhere (`(billing.billingStatusID = :billingStatusID and :customerID=0 and billing.isActive = 1 and (date(${d}) >= :fromDate and date(${d}) <= :toDate) and (billing.operationID = :operationID and :isViewAll=true))`, p)
                .orWhere (`(billing.billingStatusID = :billingStatusID and billing.customerID = :customerID and billing.isActive = 1 and (date(${d}) >= :fromDate and date(${d}) <= :toDate) and (:operationID=0 and :isViewAll=true))`, p)
                .orWhere (`(billing.billingStatusID = :billingStatusID and :customerID=0 and billing.isActive = 1 and (date(${d}) >= :fromDate and date(${d}) <= :toDate) and (:operationID=0 and :isViewAll=true))`, p)
                .orWhere (`(:billingStatusID=0 and :customerID=0 and billing.isActive = 1 and (date(${d}) >= :fromDate and date(${d}) <= :toDate) and (billing.operationID = :operationID and :isViewAll=true))`, p)
                .orWhere (`(:billingStatusID=0 and billing.customerID = :customerID and billing.isActive = 1 and (date(${d}) >= :fromDate and date(${d}) <= :toDate) and (:operationID=0 and :isViewAll=true))`, p)
                .orWhere (`(:billingStatusID=0 and :customerID=0 and billing.isActive = 1 and (date(${d}) >= :fromDate and date(${d}) <= :toDate) and (:operationID=0 and :isViewAll=true))`, p)

                .getManyAndCount().then(x => {
                    resBody.body = [{ data: x[0], total: x[1] }]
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
            console.error(error)
            resBody.status = Status.server_error
            resBody.body = [error]
            return Promise.resolve(resBody);
        }
    }

    async getBillingRequestByFile(invoiceNumber: string, operationID: any, groupID: any, departmentID: any, isDepartment: any, isViewAll: any): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        let limit = Number(process.env.limit_size);
        try {
            const x = await this.createQueryBuilder("billing")
                .innerJoinAndSelect("billing.operation", "operation")
                .leftJoinAndSelect("billing.approveby", "approveby")
                .leftJoinAndSelect("billing.billingTo", "billingTo")
                .leftJoinAndSelect("billing.booking", "booking")
                .leftJoinAndSelect("booking.mode", "mode")
                .leftJoinAndSelect("booking.consignee", "consignee")
                .leftJoinAndSelect("booking.shipperExporterSeller", "shipperExporterSeller")
                .leftJoinAndSelect("billing.billingStatus", "billingStatus")
                .leftJoinAndSelect("billing.bkUser", "bkUser")
                .leftJoinAndSelect("booking.operation", "bkOperation")
                .leftJoinAndSelect("operation.group", "group")
                .leftJoinAndSelect("group.department", "department")
                .take(limit)

                .where("((billing.CKSNFile like :CKSNFile or billing.invoiceNumber like :invoiceNumber) and billing.isActive = 1 and (billing.operationID = :operationID or billing.bkUserID = :bkUserID) and :isViewAll=false)",
                    { "invoiceNumber": '%' + invoiceNumber + '%', "CKSNFile": '%' + invoiceNumber + '%', "operationID": operationID, "bkUserID": operationID })

                .orWhere("((billing.CKSNFile like :CKSNFile or billing.invoiceNumber like :invoiceNumber) and billing.isActive = 1 and :isViewAll=true)",
                    { "invoiceNumber": '%' + invoiceNumber + '%', "CKSNFile": '%' + invoiceNumber + '%', "isViewAll": isViewAll })

                .orWhere("((billing.CKSNFile like :CKSNFile or billing.invoiceNumber like :invoiceNumber) and billing.isActive = 1 and department.ID = :departmentID and :isDepartment=true)",
                    { "invoiceNumber": '%' + invoiceNumber + '%', "CKSNFile": '%' + invoiceNumber + '%', "departmentID": departmentID, "isDepartment": isDepartment })

                .getMany();
            resBody.body = x;
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }

    async removeBilling(billingID, modify_date, lastmodify_by) {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            return await this.update({ ID: billingID },
                {
                    isActive: 0,
                    modify_date: modify_date,
                    lastmodify_by: lastmodify_by

                }).then(async res => {
                    resBody.body = ["Removed"]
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

    async transferInvoiceNo(billingID, billingStatusID, operationID, bookingID, CKSNFile, modify_date, lastmodify_by): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            await this.update({ ID: billingID },
                {
                    billingStatusID: billingStatusID,
                    operationID: operationID,
                    bookingID: bookingID,
                    CKSNFile: CKSNFile,
                    modify_date: modify_date,
                    lastmodify_by: lastmodify_by,
                });
            resBody.body = [Status.success];
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }

    /**
    * @method getBillingARControlReport
    * @param
    */
    async getBillingARControlReport(filter: FilterReportModel): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const x = await this.query("CALL sp_getBillingARControlReport('" +
                filter.fromDate + "', '"
                + filter.toDate + "','"
                + filter.customerID + "','"
                + filter.userOperationID + "','"
                + filter.billingStatusID + "','"
                + filter.billingTypeID + "','"
                + filter.selectionDate + "','"
                + filter.invoiceNumber + "','"
                + filter.CKSNFile + "','"
                + filter.invoiceType
                + "');");
            resBody.body = x[0];
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }

    /**
    * @method getBillingInvoicePostingReport
    * @param
    */
    async getBillingInvoicePostingReport(filter: FilterReportModel): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const x = await this.query("CALL sp_getBillingInvoicePostingReport('" +
                filter.fromDate + "', '"
                + filter.toDate + "','"
                + filter.customerID + "','"
                + filter.userOperationID + "','"
                + filter.billingStatusID + "','"
                + filter.billingTypeID + "','"
                + filter.selectionDate + "','"
                + filter.invoiceNumber + "','"
                + filter.CKSNFile + "','"
                + filter.invoiceType
                + "');");
            resBody.body = x[0];
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }

    /**
    * @method getBillingInvoiceStatusReport
    * @param
    */
    async getBillingInvoiceStatusReport(filter: FilterReportModel): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const x = await this.query("CALL sp_getBillingInvoiceStatusReport('" +
                filter.fromDate + "', '"
                + filter.toDate + "','"
                + filter.userOperationID + "','"
                + filter.billingTypeID + "','"
                + filter.invoiceType
                + "');");
            resBody.body = x[0];
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }

    /**
    * @method getBillingReport
    * @param
    */
    async getBillingReport(filter: FilterReportModel): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const x = await this.query("CALL sp_getBillingReport('" +
                filter.fromDate + "', '"
                + filter.toDate + "','"
                + filter.customerID + "','"
                + filter.userOperationID + "','"
                + filter.billingStatusID + "','"
                + filter.billingTypeID + "','"
                + filter.selectionDate + "','"
                + filter.invoiceNumber + "','"
                + filter.CKSNFile + "','"
                + filter.invoiceType
                + "');");
            resBody.body = x[0];
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }

    /**
    * @method getBillingSOAReport
    * @param
    */
    async getBillingSOAReport(filter: FilterReportModel): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const x = await this.query("CALL sp_getBillingSOAReport('" +
                filter.fromDate + "', '"
                + filter.toDate + "','"
                + filter.customerID + "','"
                + filter.userOperationID + "','"
                + filter.billingStatusID + "','"
                + filter.billingTypeID + "','"
                + filter.selectionDate + "','"
                + filter.invoiceNumber + "','"
                + filter.CKSNFile + "','"
                + filter.invoiceType
                + "');");
            resBody.body = x[0];
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }

    async onUpdateJobNumber(billingID: number, jobNumber: string): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            await this.update({ ID: billingID },
                {
                    jobNumber: jobNumber,
                });
            resBody.body = ["Success"];
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }

    async updateBillingStatusByID(billing: Billing): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            await this.update({ ID: billing.ID },
                {
                    billingStatusID: billing.billingStatusID,
                    modify_date: billing.modify_date,
                    lastmodify_by: billing.lastmodify_by,
                    remark: billing.remark,
                    numOfReject: billing.numOfReject,
                    isRequestReject: billing.isRequestReject
                });

            let email = new EmailModel();
            email.to = [billing.operation.email];
            email.invoiceNumber = billing.invoiceNumber;
            email.htmlTemplate = "sendReturnHtml";

            await getCustomRepository(MailRepository).sendMail(email);
            resBody.body = ["Success"];
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }

    async updateBillingStatus(billing: Billing): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            await this.update({ ID: billing.ID },
                {
                    billingStatusID: billing.billingStatusID,
                    submitDate: billing.submitDate,
                    invoice_date: billing.invoice_date,
                    approveID: billing.approveID,
                    approve_date: billing.approve_date,
                    completeID: billing.completeID,
                    complete_date: billing.complete_date,
                    completedNumber: billing.completedNumber,
                    isRequestReject: billing.isRequestReject,
                    modify_date: billing.modify_date,
                    lastmodify_by: billing.lastmodify_by,
                    remark: billing.remark,
                    numOfReject: billing.numOfReject
                });

            resBody.body = ["Success"];
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }

    async updateBillingRemarkByID(billing: Billing): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            await this.update({ ID: billing.ID },
                {
                    remark: billing.remark,
                });
            resBody.body = ["Success"];
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }

    async getCountBillingStatusInMonth(filter: FilterReportModel): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const x = await this.query("CALL sp_getCountBillingStatusInMonth('" +
                filter.fromDate + "', '"
                + filter.toDate + "', '"
                + filter.operationID + "', '"
                + filter.departmentID + "', '"
                + filter.isDepartment
                + "');");
            resBody.body = x[0];
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }

    async getBillingDetailReport(filter: FilterReportModel): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const x = await this.query("CALL sp_getBillingDetailReport('" +
                filter.fromDate + "', '"
                + filter.toDate + "','"
                + filter.customerID + "','"
                + filter.userID + "','"
                + filter.billingStatusID + "','"
                + filter.selectionDate + "','"
                + filter.departmentID + "', '"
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

    async saveDataImportBillingRequest(data: any): Promise<any> {
        let response: ResponseBody<any> = new ResponseBody();
        try {
            let billings = await this.find({
                where: {
                    invoiceNumber: ("" + data.INVOICE_NO).trim(),
                    isActive: 1,
                    billingStatusID: Status.billingStatusID_Submit
                }
            });

            if (billings.length > 0) {
                let billing = billings[0];
                if (Number(Number(billing.grandTotal).toFixed(2)) === Number(Number(data.AMOUNT).toFixed(2))) {
                    if (data.STATUS) {
                        let resDStatus = await getCustomRepository(PreDefinedFieldRepository).getPreDefinedsByValue("billing_status", ("" + data.STATUS).toLowerCase());
                        if (resDStatus.status == Status.success && resDStatus.body.length > 0) {
                            billing.billingStatusID = resDStatus.body[0].ID;
                            billing.billingStatus = resDStatus.body[0];
                        }
                    }

                    if (data.MODIFY_DATE) {
                        billing.modify_date = data.MODIFY_DATE;
                    }

                    if (data.MODIFY_BY) {
                        billing.lastmodify_by = data.MODIFY_BY;
                    }

                    if (data.APPROVED_BY) {
                        billing.approveID = data.APPROVED_BY;
                    }

                    await this.save(billing);
                    response.status = Status.success;
                    response.body = [Status.success];
                } else {
                    response.status = Status.logic_error;
                    response.body = ["Amount doesn't match!"];
                }

            } else {
                response.status = Status.logic_error;
                response.body = ["Billing not found!, You can approve only submitted status"];
            }
            return Promise.resolve(response);

        } catch (error) {
            response.status = Status.server_error;
            response.body = [error];
            return Promise.resolve(response);
        }
    }

    async onUpdateRejectBilling(billing: Billing): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            await this.update({ ID: billing.ID },
                {
                    isRequestReject: billing.isRequestReject,
                    modify_date: billing.modify_date,
                    lastmodify_by: billing.lastmodify_by,
                });

            resBody.body = ["Success"];
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }

    async getRequestRejectBillingList(filter: FilterReportModel) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const result = await this.createQueryBuilder("billing")
                .innerJoinAndSelect("billing.operation", "operation")
                .leftJoinAndSelect("billing.approveby", "approveby")
                .leftJoinAndSelect("billing.billingTo", "billingTo")
                .leftJoinAndSelect("billing.booking", "booking")
                .leftJoinAndSelect("booking.mode", "mode")
                .leftJoinAndSelect("booking.consignee", "consignee")
                .leftJoinAndSelect("booking.shipperExporterSeller", "shipperExporterSeller")
                .leftJoinAndSelect("billing.billingStatus", "billingStatus")
                .leftJoinAndSelect("operation.group", "group")
                .leftJoinAndSelect("group.department", "department")
                .leftJoinAndSelect("billing.bkUser", "bkUser")
                .leftJoinAndSelect("booking.operation", "bkOperation")

                .orderBy("billing.modify_date", "DESC")
                .skip(filter.pageIndex)
                .take(filter.pageSize)

                // cs condition
                .where("(billing.isRequestReject = 1 and billing.isActive = 1 and (billing.operationID = :operationID or billing.bkUserID = :bkUserID) and :isViewAll=false)",
                    { "operationID": filter.operationID, "bkUserID": filter.operationID, "isViewAll": filter.isViewAll })

                // view by department
                .orWhere("(billing.isRequestReject = 1 and billing.isActive = 1 and department.ID = :departmentID and :isDepartment=true)",
                    { "departmentID": filter.departmentID, "isDepartment": filter.isDepartment })

                // Mm or Ac condition
                .orWhere("(billing.isRequestReject = 1 and billing.isActive = 1 and :isViewAll=true)",
                    { "isViewAll": filter.isViewAll })

                .getManyAndCount();

            resBody.body = [{ data: result[0], total: result[1] }];
            resBody.status = Status.success;
            return await Promise.resolve(resBody);

        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }

    async getCountRequestRejectBilling(filter: FilterReportModel) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const result = await this.createQueryBuilder("billing")
                .innerJoinAndSelect("billing.operation", "operation")
                .leftJoinAndSelect("operation.group", "group")
                .leftJoinAndSelect("group.department", "department")
                .leftJoinAndSelect("billing.bkUser", "bkUser")

                // cs condition
                .where("(billing.isRequestReject = 1 and billing.isActive = 1 and (billing.operationID = :operationID or billing.bkUserID = :bkUserID) and :isViewAll=false)",
                    { "operationID": filter.operationID, "bkUserID": filter.operationID, "isViewAll": filter.isViewAll })

                // view by department
                .orWhere("(billing.isRequestReject = 1 and billing.isActive = 1 and department.ID = :departmentID and :isDepartment=true)",
                    { "departmentID": filter.departmentID, "isDepartment": filter.isDepartment })

                // Mm or Ac condition
                .orWhere("(billing.isRequestReject = 1 and billing.isActive = 1 and :isViewAll=true)",
                    { "isViewAll": filter.isViewAll })

                .getCount();

            resBody.body = [result];
            resBody.status = Status.success;
            return await Promise.resolve(resBody);

        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }

}