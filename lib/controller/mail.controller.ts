import { baseController } from './base.controller';
import { Request, Response } from "express";
import { MailRepository } from '../orm/repository/mail.repository';
import { getCustomRepository } from 'typeorm';

export class MailController extends baseController {
  constructor() {
    super()
    this.controllerName = "/mail/"
  }

  /**
  * @method sendMail
  * @param app 
  */
  public sendMail(app): void {
    app
      .post(this.controllerName + "sendMail",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(MailRepository).sendMail(req.body).then(
            qb => { res.send(qb) }
          )
        })
  }
}