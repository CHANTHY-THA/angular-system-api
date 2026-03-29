import { baseController } from './base.controller';
import { Request, Response } from "express";
import { getCustomRepository } from 'typeorm';
import { BankAccountRepository } from '../orm/repository/bank_account.repository';

export class BankAccountController extends baseController {
  constructor() {
    super()
    this.controllerName = "/bank-account/"
  }

  /**
  * @method getBankAccountList
  * @param app
  */
  public getBankAccountList(app): void {
    app.post(this.controllerName + "getBankAccountList",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
      },
      (req: Request, res: Response) => {
        getCustomRepository(BankAccountRepository).getBankAccountList().then(
          qb => { res.send(qb) }
        )
      })
  }
}