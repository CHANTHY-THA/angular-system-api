import { Request, Response } from "express";
import { baseController } from './base.controller';
import { getCustomRepository } from 'typeorm';
import { ExchangeRateHistoryRepository } from "../orm/repository/exchange_rate_history.repository ";

export class ExchangeHistoryController extends baseController {

  constructor() {
    super()
    this.controllerName = "/exchange-rate-history/"
  }


  /**
  * @method saveExchangeHistory
  * @param app 
  */
  public saveExchangeHistory(app): void {
    app
      .post(this.controllerName + "saveExchangeHistory",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(ExchangeRateHistoryRepository).saveExchangeHistory(req.body).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method getExchangeHistoryList
  * @param app 
  */
  public getExchangeHistoryList(app): void {
    app
      .post(this.controllerName + "getExchangeHistoryList",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let pageIndex = req.body.pageIndex
          let pageSize = req.body.pageSize
          getCustomRepository(ExchangeRateHistoryRepository).getExchangeHistoryList(pageIndex, pageSize)
            .then(
              qb => { res.send(qb) }
            )
        })
  }

  /**
* @method getCountExchangeRateHistory
* @param app 
*/
  public getCountExchangeRateHistory(app): void {
    app
      .post(this.controllerName + "getCountExchangeRateHistory",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(ExchangeRateHistoryRepository).getCountExchangeRateHistory()
            .then(
              qb => { res.send(qb) }
            )
        })
  }

  /**
  * @method getExchangeRateByDate
  * @param app 
  */
  public getExchangeRateByDate(app): void {
    app
      .post(this.controllerName + "getExchangeRateByDate",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let dateFilter = req.body.dateFilter
          getCustomRepository(ExchangeRateHistoryRepository).getExchangeRateByDate(dateFilter)
            .then(
              qb => { res.send(qb) }
            )
        })
  }

  public removeExchangeRateHistoryByID(app): void {
    app.delete(this.controllerName + "removeExchangeRateHistoryByID/:id",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(ExchangeRateHistoryRepository).removeExchangeRateHistoryByID(Number.parseInt(req.params.id))
            .then(
              qb => { res.send(qb) }
            )
        })
  }

}