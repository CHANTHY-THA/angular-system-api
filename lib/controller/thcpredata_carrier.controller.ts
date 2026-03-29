import { baseController } from './base.controller';
import { Request, Response } from "express";
import { getCustomRepository } from 'typeorm';
import { ThcPredataCarrierRepository } from '../orm/repository/thcpredata.repository';

export class ThcPredataCarrierController extends baseController {

  constructor() {
    super()
    this.controllerName = "/thcpredatacarrier/"
  }

  /**
  * @method saveThcRequestExpense
  * @param app 
  */
  public saveThcPredata(app): void {
    app
      .post(this.controllerName + "saveThcPredata",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(ThcPredataCarrierRepository).saveThcPredata(req.body).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method getThcPredataList
  * @param app 
  */
  public getThcPredataList(app): void {
    app
      .post(this.controllerName + "getThcPredataList",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let pageIndex = req.body.pageIndex
          let pageSize = req.body.pageSize
          getCustomRepository(ThcPredataCarrierRepository).getThcPredataList(pageIndex, pageSize).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method getAllThcPredataList
  * @param app 
  */
  public getAllThcPredataList(app): void {
    app
      .post(this.controllerName + "getAllThcPredataList",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(ThcPredataCarrierRepository).getAllThcPredataList().then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method getCountThcPredata
  * @param app 
  */
  public getCountThcPredata(app): void {
    app
      .post(this.controllerName + "getCountThcPredata",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(ThcPredataCarrierRepository).getCountThcPredata().then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method getThcPredataByID
  * @param app 
  */
  public getThcPredataByID(app): void {
    app
      .post(this.controllerName + "getThcPredataByID",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let thcpredataID = req.body.thcpredataID
          getCustomRepository(ThcPredataCarrierRepository).getThcPredataByID(thcpredataID).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method removeThcePredata
  * @param app 
  */
  public removeThcePredata(app): void {
    app
      .post(this.controllerName + "removeThcePredata",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let thcpredataID = req.body.thcpredataID
          getCustomRepository(ThcPredataCarrierRepository).removeThcePredata(thcpredataID).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method getThcPredataByName
  * @param app 
  */
  public getThcPredataByName(app): void {
    app
      .post(this.controllerName + "getThcPredataByName",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let name = req.body.name
          getCustomRepository(ThcPredataCarrierRepository).getThcPredataByName(name).then(
            qb => { res.send(qb) }
          )
        })
  }

}