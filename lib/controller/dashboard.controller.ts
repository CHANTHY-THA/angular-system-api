import { baseController } from './base.controller';
import { Application, Request, Response } from "express";
import { getCustomRepository } from 'typeorm';
import { BookingRepository } from '../orm/repository/booking.repository';
import { BillingRequestRepository } from '../orm/repository/billing.repository';

export class DashboardController extends baseController {

  constructor() {
    super()
    this.controllerName = "/Dashboard/"
  }


  /**
* @method getCountBookingStatusInMonth
* @param app 
*/
  public getCountBookingStatusInMonth(app): void {
    app
      .post(this.controllerName + "getCountBookingStatusInMonth",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let filterModel = req.body as FilterReportModel
          getCustomRepository(BookingRepository).getCountBookingStatusInMonth(filterModel).then(
            qb => { res.send(qb) }
          )
        })
  }

  public getCountDataInMonth(app): void {
    app
      .post(this.controllerName + "getCountDataInMonth",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let filterModel = req.body as FilterReportModel
          getCustomRepository(BookingRepository).getCountDataInMonth(filterModel).then(
            qb => { res.send(qb) }
          )
        })
  }

  public getCountMonthlyBooking(app): void {
    app
      .post(this.controllerName + "getCountMonthlyBooking",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let filterModel = req.body as FilterReportModel
          getCustomRepository(BookingRepository).getCountMonthlyBooking(filterModel).then(
            qb => { res.send(qb) }
          )
        })
  }

  // billing dashboard controller
  public getCountBillingStatusInMonth(app: Application): void {
    app
      .post(this.controllerName + "getCountBillingStatusInMonth",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let filterModel = req.body as FilterReportModel
          getCustomRepository(BillingRequestRepository).getCountBillingStatusInMonth(filterModel).then(
            qb => { res.send(qb) }
          )
        })
  }


}