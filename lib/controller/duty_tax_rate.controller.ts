import { Request, Response } from "express";
import { baseController } from './base.controller';
import { getCustomRepository } from 'typeorm';
import { DutyTaxRateRepository } from "../orm/repository/duty_tax_rate.repository";

export class DutyTaxRateController extends baseController {
  constructor() {
    super()
    this.controllerName = "/dutyTax/"
  }

  /**
  * @method saveDutyTaxRate
  * @param app 
  */
  public saveDutyTaxRate(app): void {
    app
      .post(this.controllerName + "saveDutyTaxRate",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(DutyTaxRateRepository).saveDutyTaxRate(req.body).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method getDutyTaxRateList
  * @param app 
  */
  public getDutyTaxRateList(app): void {
    app
      .post(this.controllerName + "getDutyTaxRateList",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(DutyTaxRateRepository).getDutyTaxRateList(req.body)
            .then(
              qb => { res.send(qb) }
            )
        })
  }

  /**
  * @method getDutyTaxRateByID
  * @param app 
  */
  public getDutyTaxRateByID(app): void {
    app
      .post(this.controllerName + "getDutyTaxRateByID",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let id = req.body.ID
          getCustomRepository(DutyTaxRateRepository).getDutyTaxRateByID(id).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method getDutyTaxRateByDate
  * @param app 
  */
  public getDutyTaxRateByDate(app): void {
    app
      .post(this.controllerName + "getDutyTaxRateByDate",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let date = req.body.date;
          let typeID = req.body.typeID;
          getCustomRepository(DutyTaxRateRepository).getDutyTaxRateByDate(date, typeID)
            .then(
              qb => { res.send(qb) }
            )
        })
  }

  public getDutyTaxRateByFilter(app): void {
    app
      .post(this.controllerName + "getDutyTaxRateByFilter",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let date = req.body.date;
          getCustomRepository(DutyTaxRateRepository).getDutyTaxRateByFilter(date)
            .then(
              qb => { res.send(qb) }
            )
        })
  }

  public getLatestDutyTaxRate(app): void {
    app.get(this.controllerName + "getLatestDutyTaxRate",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
      },
      (req: Request, res: Response) => {
        getCustomRepository(DutyTaxRateRepository).getLatestDutyTaxRate()
          .then(
            qb => { res.send(qb) }
          )
      })
  }

  /**
  * @method getCountDutyTaxRate
  * @param app 
  */
  public getCountDutyTaxRate(app): void {
    app
      .post(this.controllerName + "getCountDutyTaxRate",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(DutyTaxRateRepository).getCountDutyTaxRate().then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method deleteDutyTaxByID
  * @param app 
  */
  public deleteDutyTaxByID(app): void {
    app
      .post(this.controllerName + "deleteDutyTaxByID",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(DutyTaxRateRepository).deleteDutyTaxByID(req.body.ID).then(
            qb => { res.send(qb) }
          )
        })
  }

}