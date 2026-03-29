import { Request, Response } from "express";
import { getCustomRepository } from "typeorm"
import { baseController } from './base.controller';
import { ContainerDieselRepository } from "../orm/repository/container_diesel.repository"

export class ContainerDieselController extends baseController {

  constructor() {
    super()
    this.controllerName = "/containerDiesel/"
  }

  saveContainerDiesel(app): void {
    app.post(this.controllerName + "saveContainerDiesel",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
      },
      (req: Request, res: Response) => {
        getCustomRepository(ContainerDieselRepository).saveContainerDiesel(req.body).then(
          qb => { res.send(qb) }
        )
      })
  }

  getDieselByContainerID(app): void {
    app.get(this.controllerName + "getDieselByContainerID/:id",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
      },
      (req: Request, res: Response) => {
        let id = parseInt(req.params.id);
        getCustomRepository(ContainerDieselRepository).getDieselByContainerID(id).then(
          qb => { res.send(qb) }
        )
      })
  }

  deleteDieselByID(app): void {
    app.delete(this.controllerName + "deleteDieselByID/:id",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
      },
      (req: Request, res: Response) => {
        let id = parseInt(req.params.id);
        getCustomRepository(ContainerDieselRepository).deleteDieselByID(id).then(
          qb => { res.send(qb) }
        )
      })
  }
}