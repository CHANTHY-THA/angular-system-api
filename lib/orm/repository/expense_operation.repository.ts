import { Brackets, EntityRepository, getCustomRepository, Repository } from 'typeorm';
import { ResponseBody } from './responseBody';
import { Status } from '../../controller/base.controller';
import { ExpenseOperation } from '../entity/expense_operation.entity';
import { ExpenseServiceRepository } from './expense_serviceoperation.repository';
import { ExpenseCodeRepository } from './expense.code.repository';
import { BookingRepository } from './booking.repository';
import { PreDefinedFieldRepository } from './preDefined.repository';

@EntityRepository(ExpenseOperation)
export class ExpenseOperationRepository extends Repository<ExpenseOperation> {

    async saveExpenseOperation(expense: ExpenseOperation) {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {

            let exptemplate = expense.expensetemplate
            await getCustomRepository(ExpenseServiceRepository).saveExpense(exptemplate)
            expense.expensetemplate = exptemplate
            expense.submitDate = expense.submitDate != undefined ? expense.submitDate : "";

            /**Generate cod for Quickbook account number */
            if (this.hasNumber(expense.EXFile) == false) {
                return await getCustomRepository(ExpenseCodeRepository).findOne().then(async res => {
                    let label = "APB";
                    let code = "000";
                    let blank = "";

                    expense.EXFile = label
                    let number = Number(res.value.toString()) + 1
                    let year = new Date().getFullYear().toString();
                    let month = (new Date(expense.submitDate.toString()).getMonth() + 1).toString().padStart(2, "0");
                    let newmonth = new Date().getMonth() + 1;
                    expense.EXFile = expense.EXFile + year.substring(2, 4) + month;
                    let newID = res.value.toString().substring(0, res.value.toString().length - number.toString().length) + number;

                    if (expense.expenseStatusID == Status.expenseStatusID_Approve) {
                        expense.EXFile = expense.EXFile + newID;

                    } else {
                        expense.EXFile = blank;
                    }

                    //Check new month and current month
                    if (newmonth - Number(month) === 0) {
                        res.value = newID
                    } else {
                        // Reset number to 000
                        res.value = code;
                    }

                    // Save expense request
                    return await this.save(expense).then(async bcode => {
                        if (expense.expenseStatusID == Status.expenseStatusID_Approve) { // Approve date from MG
                            await getCustomRepository(ExpenseCodeRepository).save(res)
                        }
                        resBody.body = [bcode];
                        resBody.status = Status.success
                        return Promise.resolve(resBody)
                    }).catch(error => {
                        resBody.body = [error.message]
                        resBody.status = Status.logic_error
                        return Promise.resolve(resBody)
                    })

                })

            } else {
                return await this.save(expense).then(async bcode => {
                    resBody.body = [bcode];
                    resBody.status = Status.success
                    return Promise.resolve(resBody)
                }).catch(error => {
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

    //check if have number or not
    hasNumber(myString) {
        return /\d/.test(myString);
    }

    /**
   * 
   * @param RemoveEpense
   */
    async removeExpense(expenseID: number) {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            return await this.update({ ID: expenseID }, { isActive: 0 }).then(async res => {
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

    async getListExpenseOperations(filter: FilterReportModel): Promise<ResponseBody<any>> {
        const resBody = new ResponseBody<any>();
        const { expenseStatusID, userID, departmentID, isDepartment, isViewAll, pageIndex, pageSize } = filter;
        const expenseStatusReject = Status.expenseStatusID_Reject;
        const params = { expenseStatusID, expenseStatusReject, userID, departmentID, isDepartment, isViewAll };

        try {
            const result = await this.createQueryBuilder("expense")
                .innerJoinAndSelect("expense.operation", "operation")
                .innerJoinAndSelect("expense.officeops", "officeops")
                .leftJoinAndSelect("expense.ckoperation", "ckoperation")
                .leftJoinAndSelect("expense.approveby", "approveby")
                .leftJoinAndSelect("expense.booking", "booking")
                .leftJoinAndSelect("booking.consignee", "consignee")
                .leftJoinAndSelect("booking.customer", "customer")
                .leftJoinAndSelect("booking.shipperExporterSeller", "shipperExporterSeller")
                .leftJoinAndSelect("expense.expenseStatus", "expenseStatus")
                .leftJoinAndSelect("expense.expensetemplate", "expensetemplate")
                .leftJoinAndSelect("expensetemplate.serviceops", "serviceops")
                .leftJoinAndSelect("ckoperation.group", "group")
                .leftJoinAndSelect("group.department", "department")
                .where("expense.isActive = 1")
                .andWhere(new Brackets(qb => qb
                    // Border & CS staff: own expenses, optionally filtered by status
                    .where(
                        `:isViewAll = false
                         AND (expense.operationID = :userID OR expense.ckoperationID = :userID)
                         AND (expense.expenseStatusID = :expenseStatusID OR expense.expenseStatusID = :expenseStatusReject OR :expenseStatusID = 0)`,
                        params
                    )
                    // Department / team leader: view team expenses by status
                    .orWhere(
                        `:isDepartment = true
                         AND department.ID = :departmentID
                         AND (expense.expenseStatusID = :expenseStatusID OR :expenseStatusID = 0)`,
                        params
                    )
                    // Admin / manager: full view, optionally filtered by status and/or operation
                    .orWhere(
                        `:isViewAll = true
                         AND (expense.expenseStatusID = :expenseStatusID OR :expenseStatusID = 0)
                         AND (expense.operationID = :userID OR :userID = 0)`,
                        params
                    )
                ))
                .orderBy("expense.modify_date", "DESC")
                .skip(pageIndex)
                .take(pageSize)
                .getManyAndCount();

            resBody.body = [{ data: result[0], total: result[1] }];
            resBody.status = Status.success;
            return resBody;

        } catch (error) {
            console.log(error);
            resBody.status = Status.server_error;
            resBody.body = [error];
            return resBody;
        }
    }

    /**
* @method saveExpenseTemp
* @param groupID 
* @param userID 
*/
    async saveExpenseTemp(ID, savetemplate, istemplate): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody()

        try {
            return await this.update({ ID: ID }, { savetemplate: savetemplate, istemplate: istemplate }).then(async res => {
                resBody.body = ["1"]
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
* @@method getExistingExpenseBycksnfile
*/
    getExistingExpenseBycksnfile(CKSNFile): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            return this.createQueryBuilder("expense")
                .select("expense.CKSNFile")
                // .addSelect("booking.CKSNFile")
                .where("expense.CKSNFile like :CKSNFile and expense.isActive=1", { CKSNFile: '%' + CKSNFile + '%' })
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


    async getExpenseByID(ID: number): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            // if (expense.isEdit == '1') {
            const response = await this.createQueryBuilder("expense")
                .innerJoinAndSelect("expense.operation", "operation")
                .innerJoinAndSelect("operation.office", "office")
                .leftJoinAndSelect("expense.booking", "booking")
                .leftJoinAndSelect("booking.consignee", "consignee")
                .leftJoinAndSelect("booking.customer", "customer")
                .leftJoinAndSelect("booking.shipperExporterSeller", "shipperExporterSeller")
                .leftJoinAndSelect("booking.container", "container")
                .leftJoinAndSelect("expense.ckoperation", "ckoperation")
                .leftJoinAndSelect("expense.approveby", "approveby")
                .leftJoinAndSelect("expense.expensetemplate", "expensetemplate")
                .leftJoinAndSelect("expense.expenseStatus", "expenseStatus")
                .leftJoinAndSelect("expensetemplate.serviceops", "serviceops")
                .leftJoinAndSelect("booking.subCustomer", "subCustomer")
                .leftJoinAndSelect("subCustomer.subcustom", "subcustom")
                .leftJoinAndSelect("container.bizpartner", "bizpartner")
                .leftJoinAndSelect("container.truck", "truck")

                .where("expense.ID=:ID", { ID: ID })
                .getMany();
            resBody.body = response;
            resBody.status = Status.success;
            return await Promise.resolve(resBody);

            // } 

            // else {
            //     try {
            //         const x_1 = await this.createQueryBuilder("expense")
            //             .innerJoinAndSelect("expense.operation", "operation")
            //             .leftJoinAndSelect("expense.expensetemplate", "expensetemplate")
            //             .leftJoinAndSelect("expense.expenseStatus", "expenseStatus")
            //             .leftJoinAndSelect("expensetemplate.serviceops", "serviceops")
            //             .where("expense.ID=:ID", { ID: expense.ID })
            //             .getMany();
            //         let rr_2: ResponseBody<any> = new ResponseBody();
            //         rr_2.body = x_1;
            //         rr_2.status = Status.success;
            //         return await Promise.resolve(rr_2);
            //     } catch (err_1) {
            //         console.log(err_1);
            //         let rr_3: ResponseBody<any> = new ResponseBody();
            //         rr_3.body = [err_1];
            //         rr_3.status = Status.logic_error;
            //         return await Promise.resolve(rr_3);
            //     }
            // }

        } catch (error) {
            console.log(error)
            resBody.status = Status.server_error
            resBody.body = [error]
            return Promise.resolve(resBody);
        }
    }




    async getExpenseRequestByCKSNNo(filter: FilterReportModel): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const result = await this.createQueryBuilder("expense")
                .innerJoinAndSelect("expense.operation", "operation")
                .innerJoinAndSelect("expense.officeops", "officeops")
                .leftJoinAndSelect("expense.ckoperation", "ckoperation")
                .leftJoinAndSelect("expense.approveby", "approveby")
                .leftJoinAndSelect("expense.booking", "booking")
                .leftJoinAndSelect("booking.consignee", "consignee")
                .leftJoinAndSelect("booking.customer", "customer")
                .leftJoinAndSelect("booking.shipperExporterSeller", "shipperExporterSeller")
                .leftJoinAndSelect("expense.expenseStatus", "expenseStatus")
                .leftJoinAndSelect("booking.container", "container")
                .leftJoinAndSelect("container.bizpartner", "bizpartner")
                .leftJoinAndSelect("container.truck", "truck")
                .leftJoinAndSelect("ckoperation.group", "group")
                .leftJoinAndSelect("group.department", "department")
                .orderBy("expense.modify_date", "DESC")
                .take(Number(process.env.limit_size))

                // view by user or operation
                .where("(REPLACE(lower(expense.CKSNFile),' ','') like :CKSNFile and expense.isActive = 1 and (expense.operationID = :operationID or expense.ckoperationID = :ckoperationID))",
                    {
                        "CKSNFile": '%' + filter.CKSNFile.toLowerCase().replace(/\s+/g, "") + '%',
                        "operationID": filter.userID,
                        "ckoperationID": filter.userID,
                        "groupID": filter.groupID
                    })

                // view by department
                .orWhere("(REPLACE(lower(expense.CKSNFile),' ','') like :CKSNFile and expense.isActive = 1 and department.ID = :departmentID and :isDepartment=true)",
                    {
                        "CKSNFile": '%' + filter.CKSNFile.toLowerCase().replace(/\s+/g, "") + '%',
                        "departmentID": filter.departmentID,
                        "isDepartment": filter.isDepartment
                    })

                // view all
                .orWhere("(REPLACE(lower(expense.CKSNFile),' ','') like :CKSNFile and expense.isActive = 1 and :isViewAll=true)",
                    {
                        "CKSNFile": '%' + filter.CKSNFile.toLowerCase().replace(/\s+/g, "") + '%',
                        "groupID": filter.groupID,
                        "isViewAll": filter.isViewAll
                    })

                .getManyAndCount();

            resBody.body = [{ data: result[0], total: result[1] }];
            resBody.status = Status.success;
            return resBody;
        } catch (err) {
            console.log(err);
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return resBody;
        }
    }

    //reporting expense enter batch QB (store procedure)
    getEnterBatchReport(filter: FilterReportModel) {
        let resBody: ResponseBody<any> = new ResponseBody()

        try {
            return this.query("CALL sp_getEnterBatchReport('"
                + filter.fromDate + "', '"
                + filter.toDate + "','"
                + filter.expenseStatusID + "','"
                + filter.userOperationID + "','"
                + filter.officeID + "','"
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

    getExpenseSummaryReport(filter: FilterReportModel) {
        let resBody: ResponseBody<any> = new ResponseBody()

        try {
            return this.query("CALL sp_getSummaryReport('"
                + filter.fromDate + "', '"
                + filter.toDate + "','"
                + filter.expenseStatusID + "','"
                + filter.userOperationID + "','"
                + filter.officeID + "','"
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

    getExpenseReport(filter: FilterReportModel) {
        let resBody: ResponseBody<any> = new ResponseBody()

        try {
            return this.query("CALL sp_getExpenseReport('"
                + filter.fromDate + "', '"
                + filter.toDate + "','"
                + filter.expenseStatusID + "','"
                + filter.userOperationID + "','"
                + filter.officeID + "','"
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

    async getListExpenseByFilter(filter: FilterReportModel): Promise<ResponseBody<any>> {
        const resBody = new ResponseBody<any>();
        const { expenseStatusID, userID, departmentID, isDepartment, isViewAll,
            pageIndex, pageSize, fromDate, toDate, selectionDate, selectedStatuses } = filter;
        const expenseStatusReject = Status.expenseStatusID_Reject;

        // Dynamic date column based on selectionDate
        const dateColMap: Record<string, string> = {
            complete_date: 'expense.complete_date',
            submit_date:   'expense.submitDate',
        };
        const dateCol = dateColMap[selectionDate] ?? 'expense.createdDate';

        // Status condition: single or multiple
        const hasMultiStatus = selectedStatuses?.length > 0;
        const statusExpr = hasMultiStatus
            ? 'expense.expenseStatusID IN (:...selectedStatuses)'
            : '(expense.expenseStatusID = :expenseStatusID OR :expenseStatusID = 0)';

        const params = {
            expenseStatusID, expenseStatusReject,
            userID, departmentID, isDepartment, isViewAll,
            fromDate, toDate,
            ...(hasMultiStatus ? { selectedStatuses } : {})
        };

        try {
            const result = await this.createQueryBuilder("expense")
                .innerJoinAndSelect("expense.operation", "operation")
                .innerJoinAndSelect("expense.officeops", "officeops")
                .leftJoinAndSelect("expense.ckoperation", "ckoperation")
                .leftJoinAndSelect("expense.approveby", "approveby")
                .leftJoinAndSelect("expense.booking", "booking")
                .leftJoinAndSelect("booking.customer", "customer")
                .leftJoinAndSelect("booking.consignee", "consignee")
                .leftJoinAndSelect("booking.shipperExporterSeller", "shipperExporterSeller")
                .leftJoinAndSelect("expense.expenseStatus", "expenseStatus")
                .leftJoinAndSelect("ckoperation.group", "group")
                .leftJoinAndSelect("group.department", "department")
                .where("expense.isActive = 1")
                .andWhere(new Brackets(qb => qb
                    // Border & CS staff: own expenses filtered by date range and status
                    .where(
                        `:isViewAll = false
                         AND (expense.operationID = :userID OR expense.ckoperationID = :userID)
                         AND date(${dateCol}) >= :fromDate AND date(${dateCol}) <= :toDate
                         AND (${statusExpr} OR expense.expenseStatusID = :expenseStatusReject)`,
                        params
                    )
                    // Department / team leader view
                    .orWhere(
                        `:isDepartment = true
                         AND department.ID = :departmentID
                         AND date(${dateCol}) >= :fromDate AND date(${dateCol}) <= :toDate
                         AND ${statusExpr}`,
                        params
                    )
                    // Admin / manager: full view filtered by date range, status, and optional operation
                    .orWhere(
                        `:isViewAll = true
                         AND date(${dateCol}) >= :fromDate AND date(${dateCol}) <= :toDate
                         AND ${statusExpr}
                         AND (expense.operationID = :userID OR :userID = 0)`,
                        params
                    )
                ))
                .orderBy("expense.modify_date", "DESC")
                .skip(pageIndex)
                .take(pageSize)
                .getManyAndCount();

            resBody.body = [{ data: result[0], total: result[1] }];
            resBody.status = Status.success;
            return resBody;

        } catch (error) {
            console.log(error);
            resBody.status = Status.server_error;
            resBody.body = [error];
            return resBody;
        }
    }

    updateckoperationByID(bookingID, operationID): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            return this.update({ bookingID: bookingID }, { ckoperationID: operationID })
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

    async updateExpenseStatus(expenseRequest: ExpenseOperation): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            await this.update(
                { ID: expenseRequest.ID },
                {
                    expenseStatusID: expenseRequest.expenseStatusID,
                    approveID: expenseRequest.approveID,
                    approve_date: expenseRequest.approve_date,
                    lastmodify_by: expenseRequest.lastmodify_by,
                    modify_date: expenseRequest.modify_date,
                    feedback: expenseRequest.feedback,
                    numOfExist: expenseRequest.numOfExist,
                    complete_date: expenseRequest.complete_date,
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

    updateNumOfexist(ID, numOfExist): Promise<any> {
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

    getExpenseNotification(modifyDate, operationID, isViewAll): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            return this.createQueryBuilder("expense")
                .select("expense.CKSNFile")
                .addSelect("expense.isEdit")
                .addSelect("expense.expenseStatusID")
                .addSelect("expense.lastmodify_by")
                .addSelect("expense.modify_date")
                .orderBy("expense.modify_date", "DESC")

                .where("(expense.isActive = 1 and expense.istemplate = false and (date(expense.modify_date) = :modifyDate) and (expense.operationID = :operationID or expense.ckoperationID = :ckoperationID) and :isViewAll=false)",
                    { "modifyDate": modifyDate, "ckoperationID": operationID, "operationID": operationID, "isViewAll": isViewAll })
                .orWhere("(expense.isActive = 1 and expense.istemplate = false and (date(expense.modify_date) = :modifyDate) and :isViewAll=true)",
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

    getCustomerJobReport(filter: FilterReportModel) {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            return this.query("CALL sp_getCustomerJobReport('"
                + filter.fromDate + "', '"
                + filter.toDate + "','"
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

    // approve expense
    async approveExpense(ID: any, expenseStatusID: any, approveID: any, lastmodify_by: any, modify_date: any, approve_date: any): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            try {
                await this.update({ ID: ID }, {
                    expenseStatusID: expenseStatusID,
                    approveID: approveID,
                    lastmodify_by: lastmodify_by,
                    modify_date: modify_date,
                    approve_date: approve_date,
                });
                resBody.body = ["Success"];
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

    async saveDataImportExpense(data: any) {
        let res: ResponseBody<any> = new ResponseBody();
        try {
            let expenses = await this.createQueryBuilder('expense')
                .leftJoinAndSelect("expense.expenseStatus", "expenseStatus")
                .where('expense.CKSNFile = :CKSNFile and expense.isActive = :isActive', { CKSNFile: ("" + data.FILE_NO).trim(), isActive: 1 })
                .getMany();

            if (expenses.length > 0) {
                // check expense amount
                const matchedExpenses = expenses.filter(ex => Number(Number(ex.amount).toFixed(2)) === Number(Number(data.AMOUNT).toFixed(2)));

                if (matchedExpenses && matchedExpenses.length == 1) {
                    let expense = matchedExpenses[0];
                    // check status is submitted
                    if (expense.expenseStatusID == Status.expenseStatusID_Submitted) {
                        if (data.STATUS) {
                            let resDStatus = await getCustomRepository(PreDefinedFieldRepository).getPreDefinedsByValue("expense_status", ("" + data.STATUS).toLowerCase());
                            if (resDStatus.status == Status.success && resDStatus.body.length > 0) {
                                expense.expenseStatusID = resDStatus.body[0].ID;
                                expense.expenseStatus = resDStatus.body[0];
                            }
                        }

                        if (data.MODIFY_DATE) {
                            expense.modify_date = data.MODIFY_DATE;
                        }

                        if (data.MODIFY_BY) {
                            expense.lastmodify_by = data.MODIFY_BY;
                        }

                        if (data.APPROVED_BY) {
                            expense.approveID = data.APPROVED_BY;
                        }

                        await this.save(expense);
                        res.status = Status.success;
                        res.body = ["Success"];

                    } else {
                        res.status = Status.logic_error;
                        res.body = ["Expense status is not Submitted!, The status is in: " + expense.expenseStatus.value];
                    }

                } else if (matchedExpenses.length > 1) {
                    res.status = Status.logic_error;
                    res.body = ["Expense request is duplicate!"];

                } else {
                    res.status = Status.logic_error;
                    res.body = ["The amount doesn't match!"];
                }

            } else {
                res.status = Status.logic_error;
                res.body = ["Expense not found!"];
            }

            return Promise.resolve(res);

        } catch (error) {
            res.status = Status.server_error;
            res.body = [error];
            return Promise.resolve(res);
        }
    }

    async getBillingExpenseRequestByCKSNFile(filter: FilterReportModel): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const result = await this.createQueryBuilder("expense")
                .innerJoinAndSelect("expense.operation", "operation")
                .innerJoinAndSelect("expense.officeops", "officeops")
                .leftJoinAndSelect("expense.ckoperation", "ckoperation")
                .leftJoinAndSelect("expense.approveby", "approveby")
                .leftJoinAndSelect("expense.booking", "booking")
                .leftJoinAndSelect("booking.consignee", "consignee")
                .leftJoinAndSelect("booking.customer", "customer")
                .leftJoinAndSelect("booking.shipperExporterSeller", "shipperExporterSeller")
                .leftJoinAndSelect("expense.expenseStatus", "expenseStatus")
                .leftJoinAndSelect("expense.expensetemplate", "expensetemplate")
                .leftJoinAndSelect("expensetemplate.serviceops", "serviceops")
                .leftJoinAndSelect("booking.container", "container")
                .leftJoinAndSelect("container.bizpartner", "bizpartner")
                .leftJoinAndSelect("container.truck", "truck")
                .leftJoinAndSelect("ckoperation.group", "group")
                .leftJoinAndSelect("group.department", "department")
                .orderBy("expense.modify_date", "DESC")

                // view by user operation
                .where("(REPLACE(lower(expense.CKSNFile),' ','') like :CKSNFile and expense.isActive = 1 and (expense.operationID = :operationID or expense.ckoperationID = :ckoperationID))",
                    {
                        "CKSNFile": '%' + filter.CKSNFile.toLowerCase().replace(/\s+/g, "") + '%',
                        "operationID": filter.operationID,
                        "ckoperationID": filter.operationID,
                        "groupID": filter.groupID
                    })

                // view by department
                .orWhere("(REPLACE(lower(expense.CKSNFile),' ','') like :CKSNFile and expense.isActive = 1 and department.ID = :departmentID and :isDepartment=true)",
                    {
                        "CKSNFile": '%' + filter.CKSNFile.toLowerCase().replace(/\s+/g, "") + '%',
                        "departmentID": filter.departmentID,
                        "isDepartment": filter.isDepartment
                    })

                // view by all users
                .orWhere("(REPLACE(lower(expense.CKSNFile),' ','') like :CKSNFile and expense.isActive = 1 and :isViewAll=true)",
                    {
                        "CKSNFile": '%' + filter.CKSNFile.toLowerCase().replace(/\s+/g, "") + '%',
                        "groupID": filter.groupID,
                        "isViewAll": filter.isViewAll
                    })

                .getMany();

            resBody.body = result;
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            console.log(err);
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }

}