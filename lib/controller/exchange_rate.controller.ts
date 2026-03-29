import { Request, Response } from "express";
import { baseController } from './base.controller';
import { getCustomRepository } from 'typeorm';
import { ExchangeRateRepository } from "../orm/repository/exchange_rate.repository";

export class ExchangeController extends baseController {

  constructor() {
    super()
    this.controllerName = "/exchange-rate/"
  }


  /**
  * @method saveExchangeRate
  * @param app 
  */
  public saveExchangeRate(app): void {
    app
      .post(this.controllerName + "saveExchangeRate",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let exchangerate = req.body
          getCustomRepository(ExchangeRateRepository).saveExchangeRate(exchangerate).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method getExchangeRateList
  * @param app 
  */
  public getExchangeRateList(app): void {
    app
      .post(this.controllerName + "getExchangeRateList",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(ExchangeRateRepository).getExchangeRateList()
            .then(
              qb => { res.send(qb) }
            )
        })
  }

  //   /**
  // * @method getCountRateService
  // * @param app 
  // */
  //   public getCountRateService(app): void {
  //     app
  //       .post(this.controllerName + "getCountRateService",
  //         (req, res, next) => {
  //           this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
  //         },
  //         (req: Request, res: Response) => {
  //           getCustomRepository(ExchangeRateRepository).getCountRateService()
  //             .then(
  //               qb => { res.send(qb) }
  //             )
  //         })
  //   }

  /**
* @method getExchangeRateByID
* @param app 
*/
  public getExchangeRateByID(app): void {
    app
      .post(this.controllerName + "getExchangeRateByID",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let exchangerateID = req.body.exchangerateID
          getCustomRepository(ExchangeRateRepository).getExchangeRateByID(exchangerateID).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method removeExchangeRate
  * @param app 
  */
  public removeExchangeRate(app): void {
    app
      .post(this.controllerName + "removeExchangeRate",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let exchangerateID = req.body.exchangerateID
          getCustomRepository(ExchangeRateRepository).removeExchangeRate(exchangerateID).then(
            qb => { res.send(qb) }
          )
        })
  }


}