import { baseController } from './base.controller';
import { Request, Response } from "express";
import { getCustomRepository } from 'typeorm';
import { ThcRequestExpenseRepository } from '../orm/repository/thcrequest_expense.repository';

export class ThcRequestExpenseController extends baseController {

  constructor() {
    super()
    this.controllerName = "/thcrequestexpense/"
  }

  /**
  * @method saveThcRequestExpense
  * @param app 
  */
  public saveThcRequestExpense(app): void {
    app
      .post(this.controllerName + "saveThcRequestExpense",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(ThcRequestExpenseRepository).saveThcRequestExpense(req.body).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method getThcRequestExpenseList
  * @param app 
  */
  public getThcRequestExpenseList(app): void {
    app
      .post(this.controllerName + "getThcRequestExpenseList",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let pageIndex = req.body.pageIndex
          let pageSize = req.body.pageSize
          let thcrequestStatusID = req.body.thcrequestStatusID
          let operationID = req.body.userID
          let groupID = req.body.groupID
          let isViewAll = req.body.isViewAll
          getCustomRepository(ThcRequestExpenseRepository).getThcRequestExpenseList(pageIndex, pageSize, thcrequestStatusID, operationID, groupID, isViewAll).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method getCountThcRequest
  * @param app 
  */
  public getCountThcRequest(app): void {
    app
      .post(this.controllerName + "getCountThcRequest",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let thcrequestStatusID = req.body.thcrequestStatusID
          let operationID = req.body.userID
          let isViewAll = req.body.isViewAll
          getCustomRepository(ThcRequestExpenseRepository).getCountThcRequest(thcrequestStatusID, operationID, isViewAll).then(
            qb => { res.send(qb) }
          )
        })
  }


  /**
  * @method getThcRequestExpenseByID
  * @param app 
  */
  public getThcRequestExpenseByID(app): void {
    app
      .post(this.controllerName + "getThcRequestExpenseByID",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let thcID = req.body.thcID
          getCustomRepository(ThcRequestExpenseRepository).getThcRequestExpenseByID(thcID).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method removeThceRequest
  * @param app 
  */
  public removeThceRequest(app): void {
    app
      .post(this.controllerName + "removeThceRequest",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let ID = req.body.ID
          getCustomRepository(ThcRequestExpenseRepository).removeThceRequest(ID).then(
            qb => { res.send(qb) }
          )
        })
  }

  getThcRequestByCKSNFile(app): void {
    app.post(this.controllerName + "getThcRequestByCKSNFile",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all])
      },
      (req: Request, res: Response) => {
        getCustomRepository(ThcRequestExpenseRepository).getThcRequestByCKSNFile(req.body).then(
          qb => { res.send(qb) }
        )
      })
  }

  /**
  * @method getThcRequestByFilter
  * @param app 
  */
  public getThcRequestByFilter(app): void {
    app
      .post(this.controllerName + "getThcRequestByFilter",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let fromDate = req.body.fromDate
          let toDate = req.body.toDate
          let thcStatusID = req.body.thcrequestStatusID
          let operationID = req.body.userID
          let isViewAll = req.body.isViewAll
          getCustomRepository(ThcRequestExpenseRepository).getThcRequestByFilter(fromDate, toDate, thcStatusID, operationID, isViewAll).then(
            qb => { res.send(qb) }
          )
        })
  }

  public getThcRequestByBookingID(app): void {
    app.get(this.controllerName + "getThcRequestByBookingID/:id",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all])
      },
      (req: Request, res: Response) => {
        const id = parseInt(req.params.id);
        getCustomRepository(ThcRequestExpenseRepository).getThcRequestByBookingID(id).then(
          qb => { res.send(qb) }
        )
      })
  }


  /**
  * @method getthcEnterBatchReport
  * @param app 
  */
  public getthcEnterBatchReport(app): void {
    app
      .post(this.controllerName + "getthcEnterBatchReport",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let filterModel = req.body as FilterReportModel
          getCustomRepository(ThcRequestExpenseRepository).getthcEnterBatchReport(filterModel).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method getthcExpenseSummaryReport
  * @param app 
  */
  public getthcExpenseSummaryReport(app): void {
    app
      .post(this.controllerName + "getthcExpenseSummaryReport",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let filterModel = req.body as FilterReportModel
          getCustomRepository(ThcRequestExpenseRepository).getthcExpenseSummaryReport(filterModel).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method getthcDepositContainerReport
  * @param app 
  */
  public getthcDepositContainerReport(app): void {
    app
      .post(this.controllerName + "getthcDepositContainerReport",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let filterModel = req.body as FilterReportModel
          getCustomRepository(ThcRequestExpenseRepository).getthcDepositContainerReport(filterModel).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method getThcRequestNotification
  * @param app 
  */
  public getThcRequestNotification(app): void {
    app
      .post(this.controllerName + "getThcRequestNotification",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let modifyDate = req.body.newDate
          let operationID = req.body.userID
          let isViewAll = req.body.isViewAll
          getCustomRepository(ThcRequestExpenseRepository).getThcRequestNotification(modifyDate, operationID, isViewAll).then(
            qb => { res.send(qb) }
          )
        })
  }


  /**
  * @method updateNumOfexistThc
  * @param app 
  */
  public updateNumOfexistThc(app): void {
    app
      .post(this.controllerName + "updateNumOfexistThc",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let ID = req.body.ID
          let numOfExist = req.body.numOfExist
          getCustomRepository(ThcRequestExpenseRepository).updateNumOfexistThc(ID, numOfExist).then(
            qb => { res.send(qb) }
          )
        })
  }

  updateThcRequestStatus(app): void {
    app.post(this.controllerName + "updateThcRequestStatus",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
      },
      (req: Request, res: Response) => {
        getCustomRepository(ThcRequestExpenseRepository).updateThcRequestStatus(req.body).then(
          qb => { res.send(qb) }
        )
      })
  }

}