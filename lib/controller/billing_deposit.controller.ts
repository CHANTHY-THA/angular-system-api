import { Request, Response } from "express";
import { baseController } from './base.controller';
import { getCustomRepository } from 'typeorm';
import { BillingDepositRepository } from "../orm/repository/billing_deposit.repository";

export class BillingDepositController extends baseController {

  constructor() {
    super()
    this.controllerName = "/billing-deposit/"
  }

  /**
  * @method saveBillingDeposit
  * @param app 
  */
  public saveBillingDeposit(app): void {
    app
      .post(this.controllerName + "saveBillingDeposit",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(BillingDepositRepository).saveBillingDeposit(req.body).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method getBillingDepositList
  * @param app 
  */
  public getBillingDepositList(app): void {
    app
      .post(this.controllerName + "getBillingDepositList",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let fromDate = req.body.fromDate
          let toDate = req.body.toDate
          let pageIndex = req.body.pageIndex
          let pageSize = req.body.pageSize
          let isViewAll = req.body.isViewAll
          getCustomRepository(BillingDepositRepository).getBillingDepositList(fromDate, toDate, pageIndex, pageSize, isViewAll)
            .then(
              qb => { res.send(qb) }
            )
        })
  }

  /**
* @method getCountBillingDeposit
* @param app 
*/
  public getCountBillingDeposit(app): void {
    app
      .post(this.controllerName + "getCountBillingDeposit",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let fromDate = req.body.fromDate
          let toDate = req.body.toDate
          let pageIndex = req.body.pageIndex
          let pageSize = req.body.pageSize
          let isViewAll = req.body.isViewAll
          getCustomRepository(BillingDepositRepository).getCountBillingDeposit(fromDate, toDate, pageIndex, pageSize, isViewAll)
            .then(
              qb => { res.send(qb) }
            )
        })
  }

  /**
* @method getBillingDepositByID
* @param app 
*/
  public getBillingDepositByID(app): void {
    app
      .post(this.controllerName + "getBillingDepositByID",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let depositID = req.body.depositID
          getCustomRepository(BillingDepositRepository).getBillingDepositByID(depositID).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method removeBillingDeposit
  * @param app 
  */
  public removeBillingDeposit(app): void {
    app
      .post(this.controllerName + "removeBillingDeposit",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let depositID = req.body.depositID
          let modifyDate = req.body.modifyDate
          let lastmodifyBy = req.body.lastmodifyBy
          getCustomRepository(BillingDepositRepository).removeBillingDeposit(depositID, modifyDate, lastmodifyBy).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
 * @method getBillingDepositByCKSNFile
 * @param app 
 */
  public getBillingDepositByCKSNFile(app): void {
    app
      .post(this.controllerName + "getBillingDepositByCKSNFile",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let CKSNFile = req.body.CKSNFile
          getCustomRepository(BillingDepositRepository).getBillingDepositByCKSNFile(CKSNFile).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
 * @method saveDataCustomerDepositImport
 * @param app 
 */
  public saveDataCustomerDepositImport(app): void {
    app
      .post(this.controllerName + "saveDataCustomerDepositImport",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(BillingDepositRepository).saveDataCustomerDepositImport(req.body).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
 * @method getBillingDepositReport
 * @param app 
 */
  public getBillingDepositReport(app): void {
    app
      .post(this.controllerName + "getBillingDepositReport",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(BillingDepositRepository).getBillingDepositReport(req.body).then(
            qb => { res.send(qb) }
          )
        })
  }


}