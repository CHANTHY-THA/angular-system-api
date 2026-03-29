import { baseController } from './base.controller';
import { Request, Response } from "express";
import { getCustomRepository } from 'typeorm';
import { ExpenseOperationRepository } from '../orm/repository/expense_operation.repository';
import { ExpenseServiceRepository } from '../orm/repository/expense_serviceoperation.repository';

export class ExpenseOperationController extends baseController {

  constructor() {
    super()
    this.controllerName = "/expenseoperation/"
  }

  /**
  * @method saveExpesne
  * @param app 
  */
  public saveExpenseOperation(app): void {
    app
      .post(this.controllerName + "saveExpenseOperation",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(ExpenseOperationRepository).saveExpenseOperation(req.body).then(
            qb => { res.send(qb) }
          )
        })
  }


  /**
   * @method remove
   */
  removeExpense(app): void {
    app
      .post(this.controllerName + "removeExpense",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {

          let expenseID = req.body.expenseID
          let userID = req.body.userID
          getCustomRepository(ExpenseOperationRepository).removeExpense(expenseID).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
* @method getListBookings
* @param app 
*/
  public getListExpenseOperations(app): void {
    app.post(this.controllerName + "getListExpenseOperations",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all])
      },
      (req: Request, res: Response) => {
        getCustomRepository(ExpenseOperationRepository).getListExpenseOperations(req.body)
          .then(
            qb => { res.send(qb) }
          )
      })
  }

  /**
* @method saveExpenseTemp
* @param app 
*/
  public saveExpenseTemp(app): void {
    app
      .post(this.controllerName + "saveExpenseTemp",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let ID = req.body.ID
          let savetemplate = req.body.savetemplate
          let istemplate = req.body.istemplate
          getCustomRepository(ExpenseOperationRepository).saveExpenseTemp(ID, savetemplate, istemplate)
            .then(
              qb => { res.send(qb) }
            )
        })
  }

  /**
* @method getExistingExpenseBycksnfile
* @param app 
*/
  public getExistingExpenseBycksnfile(app): void {
    app
      .post(this.controllerName + "getExistingExpenseBycksnfile",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(ExpenseOperationRepository).getExistingExpenseBycksnfile(req.body.cksnfile)
            .then(
              qb => { res.send(qb) }
            )
        })
  }


  /**
* @method getExpenseByID
* @param app 
*/
  public getExpenseByID(app): void {
    app
      .post(this.controllerName + "getExpenseByID",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let ID = req.body.ID;
          getCustomRepository(ExpenseOperationRepository).getExpenseByID(ID).then(
            qb => { res.send(qb) }
          )
        })
  }


  /**
* @method getExpenseRequestByCKSNNo
* @param app 
*/
  public getExpenseRequestByCKSNNo(app): void {
    app.post(this.controllerName + "getExpenseRequestByCKSNNo",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all])
      },
      (req: Request, res: Response) => {
        getCustomRepository(ExpenseOperationRepository).getExpenseRequestByCKSNNo(req.body).then(
          qb => { res.send(qb) }
        )
      })
  }

  /**
 * @method getEnterBatchReport
 * @param app 
 */
  public getEnterBatchReport(app): void {
    app
      .post(this.controllerName + "getEnterBatchReport",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let filterModel = req.body as FilterReportModel
          getCustomRepository(ExpenseOperationRepository).getEnterBatchReport(filterModel).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
 * @method getExpenseReport
 * @param app 
 */
  public getExpenseReport(app): void {
    app
      .post(this.controllerName + "getExpenseReport",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let filterModel = req.body as FilterReportModel
          getCustomRepository(ExpenseOperationRepository).getExpenseReport(filterModel).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
 * @method getExpenseSummaryReport
 * @param app 
 */
  public getExpenseSummaryReport(app): void {
    app
      .post(this.controllerName + "getExpenseSummaryReport",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let filterModel = req.body as FilterReportModel
          getCustomRepository(ExpenseOperationRepository).getExpenseSummaryReport(filterModel).then(
            qb => { res.send(qb) }
          )
        })
  }

  public getListExpenseByFilter(app): void {
    app.post(this.controllerName + "getListExpenseByFilter",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all])
      },
      (req: Request, res: Response) => {
        getCustomRepository(ExpenseOperationRepository).getListExpenseByFilter(req.body).then(
          qb => { res.send(qb) }
        )
      })
  }

  public updateckoperationByID(app): void {
    app
      .post(this.controllerName + "updateckoperationByID",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let bookingID = req.body.bookingID
          let operationID = req.body.operationID
          getCustomRepository(ExpenseOperationRepository).updateckoperationByID(bookingID, operationID).then(
            qb => { res.send(qb) }
          )
        })
  }

  public updateExpenseStatus(app): void {
    app.put(this.controllerName + "updateExpenseStatus",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
      },
      (req: Request, res: Response) => {
        getCustomRepository(ExpenseOperationRepository).updateExpenseStatus(req.body).then(
          qb => { res.send(qb) }
        )
      })
  }

  /**
 * @method getListExpenseByFilter
 * @param app 
 */
  public updateNumOfexist(app): void {
    app
      .post(this.controllerName + "updateNumOfexist",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let ID = req.body.ID
          let numOfExist = req.body.numOfExist
          getCustomRepository(ExpenseOperationRepository).updateNumOfexist(ID, numOfExist).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
 * @method getExpenseNotification
 * @param app 
 */
  public getExpenseNotification(app): void {
    app
      .post(this.controllerName + "getExpenseNotification",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let modifyDate = req.body.newDate
          let operationID = req.body.userID
          let isViewAll = req.body.isViewAll
          getCustomRepository(ExpenseOperationRepository).getExpenseNotification(modifyDate, operationID, isViewAll).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method getCustomerJobReport
  * @param app 
  */
  public getCustomerJobReport(app): void {
    app
      .post(this.controllerName + "getCustomerJobReport",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let filterModel = req.body as FilterReportModel
          getCustomRepository(ExpenseOperationRepository).getCustomerJobReport(filterModel).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method approveExpense
  * @param app 
  */
  public approveExpense(app): void {
    app
      .post(this.controllerName + "approveExpense",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let ID = req.body.ID;
          let expenseStatusID = req.body.expenseStatusID;
          let approveID = req.body.approveID;
          let lastmodify_by = req.body.lastmodify_by;
          let modify_date = req.body.modify_date;
          let approve_date = req.body.approve_date;
          getCustomRepository(ExpenseOperationRepository).approveExpense(ID, expenseStatusID, approveID, lastmodify_by, modify_date, approve_date).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method saveDataImportExpense
  * @param app 
  */
  public saveDataImportExpense(app): void {
    app
      .post(this.controllerName + "saveDataImportExpense",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(ExpenseOperationRepository).saveDataImportExpense(req.body).then(
            qb => { res.send(qb) }
          )
        })
  }

  public getBillingExpenseRequestByCKSNFile(app): void {
    app
      .post(this.controllerName + "getBillingExpenseRequestByCKSNFile",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all])
        },
        (req: Request, res: Response) => {
          getCustomRepository(ExpenseOperationRepository).getBillingExpenseRequestByCKSNFile(req.body).then(
            qb => { res.send(qb) }
          )
        })
  }

}