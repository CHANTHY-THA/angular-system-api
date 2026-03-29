import { baseController } from './base.controller';
import { Request, Response } from "express";
import { getCustomRepository } from 'typeorm';
import { SettingRepository } from '../orm/repository/setting.repository';

export class SettingController extends baseController {

  constructor() {
    super()
    this.controllerName = "/setting/"
  }

  public saveSetting(app) {
    app.post(this.controllerName + "saveSetting",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all])
      },
      (req: Request, res: Response) => {
        getCustomRepository(SettingRepository).saveSetting(req.body).then(
          qb => { res.send(qb) }
        )
      })
  }

  public getSettingByPage(app): void {
    app.post(this.controllerName + "getSettingByPage",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all])
      },
      (req: Request, res: Response) => {
        let pageID = req.body.pageID;
        let userID = req.body.userID;
        getCustomRepository(SettingRepository).getSettingByPage(pageID, userID).then(
          qb => { res.send(qb) }
        )
      })
  }

  public getSettingByUser(app): void {
    app.post(this.controllerName + "getSettingByUser",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all])
      },
      (req: Request, res: Response) => {
        let ID = req.body.ID;
        getCustomRepository(SettingRepository).getSettingByUser(ID).then(
          qb => { res.send(qb) }
        )
      })
  }

}