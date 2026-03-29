import { Request, Response } from "express";
import { baseController } from './base.controller';
import { getCustomRepository } from 'typeorm';
import { BillingRateRepository } from "../orm/repository/billing_rate.repository";


export class BillingRateController extends baseController {

  constructor() {
    super()
    this.controllerName = "/billing-rate/"
  }


  /**
  * @method saveBillingRate
  * @param app 
  */
  public saveBillingRate(app): void {
    app
      .post(this.controllerName + "saveBillingRate",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let billing_rate = req.body
          getCustomRepository(BillingRateRepository).saveBillingRate(billing_rate).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method getListBillingRate
  * @param app 
  */
  public getListBillingRate(app): void {
    app
      .post(this.controllerName + "getListBillingRate",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let pageIndex = req.body.pageIndex
          let pageSize = req.body.pageSize
          getCustomRepository(BillingRateRepository).getListBillingRate(pageIndex, pageSize)
            .then(
              qb => { res.send(qb) }
            )
        })
  }

  /**
* @method getCountRateService
* @param app 
*/
  public getCountRateService(app): void {
    app
      .post(this.controllerName + "getCountRateService",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(BillingRateRepository).getCountRateService()
            .then(
              qb => { res.send(qb) }
            )
        })
  }

  /**
* @method getRateByID
* @param app 
*/
  public getRateByID(app): void {
    app
      .post(this.controllerName + "getRateByID",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let rateID = req.body.rateID
          getCustomRepository(BillingRateRepository).getRateByID(rateID).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
* @method getAllListRateservice
* @param app 
*/
  public getAllListRateservice(app): void {
    app
      .post(this.controllerName + "getAllListRateservice",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(BillingRateRepository).getAllListRateservice().then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method removeBillingServiceByID
  * @param app 
  */
  public removeBillingServiceByID(app): void {
    app
      .post(this.controllerName + "removeBillingServiceByID",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let serviceID = req.body.serviceID;
          let modify_date = req.body.modify_date;
          let modify_by = req.body.modify_by;
          getCustomRepository(BillingRateRepository).removeBillingServiceByID(serviceID, modify_date, modify_by).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method getBillingServiceByName
  * @param app 
  */
  public getBillingServiceByName(app): void {
    app.post(this.controllerName + "getBillingServiceByName",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all])
        },
        (req: Request, res: Response) => {
          getCustomRepository(BillingRateRepository).getBillingServiceByName(req.body).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method saveDataImportBilling
  * @param app 
  */
  public saveDataImportBilling(app): void {
    app
      .post(this.controllerName + "saveDataImportBilling",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(BillingRateRepository).saveDataImportBilling(req.body).then(
            qb => { res.send(qb) }
          )
        })
  }


}