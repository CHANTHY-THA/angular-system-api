import { baseController } from './base.controller';
import { Request, Response } from "express";
import { getCustomRepository } from 'typeorm';
import { ExpenseServiceRepository } from '../orm/repository/expense_serviceoperation.repository';

export class ExpenseController extends baseController {

  constructor() {
    super()
    this.controllerName = "/expense/"
  }

   /**
   * @method saveExpesne
   * @param app 
   */
    public saveExpense(app): void {
      app
        .post(this.controllerName + "saveExpense",
          (req, res, next) => {
            this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
          },
          (req: Request, res: Response) => {
            getCustomRepository(ExpenseServiceRepository).saveExpense(req.body).then(
              qb => { res.send(qb) }
            )
          })
    }

   /**
   * @method saveExpesne
   * @param app 
   */
    public removeExpenseServiceoperation(app): void {
      app
        .post(this.controllerName + "removeExpenseServiceoperation",
          (req, res, next) => {
            this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
          },
          (req: Request, res: Response) => {
            getCustomRepository(ExpenseServiceRepository).removeExpenseServiceoperation(req.body.ID).then(
              qb => { res.send(qb) }
            )
          })
    }

}