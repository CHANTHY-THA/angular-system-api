import { Request, Response } from "express";
import { getCustomRepository } from "typeorm"
import { baseController } from './base.controller';
import { DieselLocationRepository } from "../orm/repository/diesel_location.repository";

export class DieselLocationController extends baseController {

  constructor() {
    super()
    this.controllerName = "/dieselLocation/"
  }

  saveDieselLocation(app): void {
    app.post(this.controllerName + "saveDieselLocation",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
      },
      (req: Request, res: Response) => {
        getCustomRepository(DieselLocationRepository).saveDieselLocation(req.body).then(
          qb => { res.send(qb) }
        )
      })
  }

  getDieselLocationByID(app): void {
    app.get(this.controllerName + "getDieselLocationByID/:id",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
      },
      (req: Request, res: Response) => {
        let id = parseInt(req.params.id);
        getCustomRepository(DieselLocationRepository).getDieselLocationByID(id).then(
          qb => { res.send(qb) }
        )
      })
  }

  getAllDieselLocationList(app): void {
    app.get(this.controllerName + "getAllDieselLocationList",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all])
      },
      (req: Request, res: Response) => {
        getCustomRepository(DieselLocationRepository).getAllDieselLocationList().then(
          qb => { res.send(qb) }
        )
      })
  }

  getDieselLocationList(app): void {
    app.post(this.controllerName + "getDieselLocationList",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all])
      },
      (req: Request, res: Response) => {
        getCustomRepository(DieselLocationRepository).getDieselLocationList(req.body).then(
          qb => { res.send(qb) }
        )
      })
  }

  getCountDieselLocation(app): void {
    app.get(this.controllerName + "getCountDieselLocation",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all])
      },
      (req: Request, res: Response) => {
        getCustomRepository(DieselLocationRepository).getCountDieselLocation().then(
          qb => { res.send(qb) }
        )
      })
  }

  getDieselLocationByFilter(app): void {
    app.get(this.controllerName + "getDieselLocationByFilter/:location",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
      },
      (req: Request, res: Response) => {
        let location = req.params.location;
        getCustomRepository(DieselLocationRepository).getDieselLocationByFilter(location).then(
          qb => { res.send(qb) }
        )
      })
  }

  deleteDieselLocationByID(app): void {
    app.delete(this.controllerName + "deleteDieselLocationByID/:id",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
      },
      (req: Request, res: Response) => {
        let id = parseInt(req.params.id);
        getCustomRepository(DieselLocationRepository).deleteDieselLocationByID(id).then(
          qb => { res.send(qb) }
        )
      })
  }
}