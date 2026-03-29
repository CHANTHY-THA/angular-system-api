import { baseController } from './base.controller';
import { Request, Response } from "express";
import { getCustomRepository } from 'typeorm';
import { CarrierRepository } from '../orm/repository/carrier.repository';

export class CarrierController extends baseController {

  constructor() {
    super()
    this.controllerName = "/Carrier/"
  }

  /**
   * @method getAllCarriers
   * @param app s
   */
  public getAllCarriers(app): void {
    app
      .post(this.controllerName + "getAllCarriers",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(CarrierRepository).getAllCarriers().then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
   * @method getAllCarriers
   * @param app s
   */
  public getListCarriers(app): void {
    app
      .post(this.controllerName + "getListCarriers",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(CarrierRepository).getListCarriers(req.body.pageIndex, req.body.pageSize).then(
            qb => { res.send(qb) }
          )
        })
  }

  getCarriersByID(app) {
    app.get(this.controllerName + "getCarriersByID/:id",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all])
      },
      (req: Request, res: Response) => {
        getCustomRepository(CarrierRepository).getCarriersByID(parseInt(req.params.id)).then(
          qb => { res.send(qb) }
        )
      })
  }


  /**
  * @method saveCarriers
  * @param app 
  */
  public addCarrier(app) {
    app
      .post(this.controllerName + "addCarrier",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(CarrierRepository).addCarrier(req.body)
            .then(
              qb => { res.send(qb) }
            )
        })
  }
  /**
  * @method saveCarriers
  * @param app 
  */
  public removeCarrier(app) {
    app
      .post(this.controllerName + "removeCarrier",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(CarrierRepository).removeCarrier(req.body.ID)
            .then(
              qb => { res.send(qb) }
            )
        })
  }

  importCarrier(app): void {
    app.post(this.controllerName + "importCarrier",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all])
      },
      (req: Request, res: Response) => {
        getCustomRepository(CarrierRepository).importCarrier(req.body.rows).then(
          qb => { res.send(qb) }
        )
      })
  }

  getCarrierByName(app) {
    app.get(this.controllerName + "getCarrierByName/:name",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all])
      },
      (req: Request, res: Response) => {
        let name = req.body.name
        getCustomRepository(CarrierRepository).getCarrierByName(req.params.name).then(
          qb => { res.send(qb) }
        )
      })
  }

}