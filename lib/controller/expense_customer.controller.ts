import { baseController } from './base.controller';
import { Request, Response } from "express";
import { getCustomRepository } from 'typeorm';
import { ExpenseCustomerRepository } from '../orm/repository/expense_customer.repository';

export class ExpenseCustomerController extends baseController {

  constructor() {
    super()
    this.controllerName = "/customerExpense/"
  }

  saveCustomerExpense(app): void {
    app
      .post(this.controllerName + "saveCustomerExpense",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(ExpenseCustomerRepository).saveCustomerExpense(req.body).then(
            qb => { res.send(qb) }
          )
        })
  }

  getAllExpenseCustomers(app): void {
    app
      .post(this.controllerName + "getAllExpenseCustomers",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(ExpenseCustomerRepository).getAllExpenseCustomers().then(
            qb => { res.send(qb) }
          )
        })
  }

  getCustomerExpenseList(app): void {
    app
      .post(this.controllerName + "getCustomerExpenseList",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(ExpenseCustomerRepository).getCustomerExpenseList(req.body).then(
            qb => { res.send(qb) }
          )
        })
  }

  getCountCustomerExpense(app): void {
    app
      .post(this.controllerName + "getCountCustomerExpense",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(ExpenseCustomerRepository).getCountCustomerExpense().then(
            qb => { res.send(qb) }
          )
        })
  }

  getCustomerExpenseByID(app): void {
    app
      .post(this.controllerName + "getCustomerExpenseByID",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(ExpenseCustomerRepository).getCustomerExpenseByID(req.body.ID).then(
            qb => { res.send(qb) }
          )
        })
  }

  removeCustomerExpenseByID(app): void {
    app
      .post(this.controllerName + "removeCustomerExpenseByID",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(ExpenseCustomerRepository).removeCustomerExpenseByID(req.body.ID).then(
            qb => { res.send(qb) }
          )
        })
  }

  getCustomerExpenseByName(app): void {
    app
      .post(this.controllerName + "getCustomerExpenseByName",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(ExpenseCustomerRepository).getCustomerExpenseByName(req.body.criterial).then(
            qb => { res.send(qb) }
          )
        })
  }
}