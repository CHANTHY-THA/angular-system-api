import { baseController } from './base.controller';
import { Request, Response } from "express";
import { getCustomRepository } from 'typeorm';
import { OfficeRepository } from '../orm/repository/office.repository';

export class OfficeController extends baseController {

  constructor() {
    super()
    this.controllerName = "/offices/"
  }

   /**
   * @method getAllCarriers
   * @param app s
   */
    public getAllOffices(app): void {
      app
        .post(this.controllerName + "getAllOffices",
          (req, res, next) => {
            this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
          },
          (req: Request, res: Response) => {
            getCustomRepository(OfficeRepository).getAllOffices().then(
              qb => { res.send(qb) }
            )
          })
    }
}