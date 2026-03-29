import { baseController } from './base.controller';
import { Request, Response } from "express";
import { getCustomRepository } from 'typeorm';
import { NotificationRepository } from '../orm/repository/notification.repository';

export class NotificationController extends baseController {

  constructor() {
    super()
    this.controllerName = "/notification/"
  }

  getNotifications(app): void {
    app.post(this.controllerName + "getNotifications",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all])
      },
      (req: Request, res: Response) => {
        getCustomRepository(NotificationRepository).getNotifications(req.body).then(
          qb => { res.send(qb) }
        )
      })
  }

  updateNotification(app): void {
    app.post(this.controllerName + "updateNotification",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all])
      },
      (req: Request, res: Response) => {
        getCustomRepository(NotificationRepository).updateNotification(req.body).then(
          qb => { res.send(qb) }
        )
      })
  }

  deleteNotification(app): void {
    app.post(this.controllerName + "deleteNotification",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all])
      },
      (req: Request, res: Response) => {
        getCustomRepository(NotificationRepository).deleteNotification(req.body).then(
          qb => { res.send(qb) }
        )
      })
  }
}