import { Request, Response } from "express";
import { baseController } from './base.controller';
import { getCustomRepository } from 'typeorm';
import { ThcServiceRepository } from '../orm/repository/thc_service.repository';

export class ThcServiceController extends baseController {

  constructor() {
    super()
    this.controllerName = "/thcService/"
  }

  saveThcService(app): void {
    app
      .post(this.controllerName + "saveThcService",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(ThcServiceRepository).saveThcService(req.body).then(
            qb => { res.send(qb) }
          )
        })
  }

  getAllThcServiceList(app): void {
    app
      .post(this.controllerName + "getAllThcServiceList",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(ThcServiceRepository).getAllThcServiceList()
            .then(
              qb => { res.send(qb) }
            )
        })
  }

  getThcServiceList(app): void {
    app
      .post(this.controllerName + "getThcServiceList",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(ThcServiceRepository).getThcServiceList(req.body)
            .then(
              qb => { res.send(qb) }
            )
        })
  }

  getCountThcService(app): void {
    app
      .post(this.controllerName + "getCountThcService",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(ThcServiceRepository).getCountThcService()
            .then(
              qb => { res.send(qb) }
            )
        })
  }

  getThcServiceByID(app): void {
    app
      .post(this.controllerName + "getThcServiceByID",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(ThcServiceRepository).getThcServiceByID(req.body.ID).then(
            qb => { res.send(qb) }
          )
        })
  }

  removeThcServiceByID(app): void {
    app
      .post(this.controllerName + "removeThcServiceByID",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(ThcServiceRepository).removeThcServiceByID(req.body.ID).then(
            qb => { res.send(qb) }
          )
        })
  }

  getThcServiceByFilter(app): void {
    app
      .post(this.controllerName + "getThcServiceByFilter",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(ThcServiceRepository).getThcServiceByFilter(req.body).then(
            qb => { res.send(qb) }
          )
        })
  }
}