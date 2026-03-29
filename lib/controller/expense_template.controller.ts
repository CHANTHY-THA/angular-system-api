import { baseController } from './base.controller';
import { Request, Response } from "express";
import { getCustomRepository } from 'typeorm';
import { ExpenseTemplateRepository } from '../orm/repository/expense_template.repository';
import { TemplateRepository } from '../orm/repository/expensetemplate.repository';

export class ExpenseTemplateController extends baseController {

  constructor() {
    super()
    this.controllerName = "/expensetemplate/"
  }

  /**
  * @method saveExpesneTemplate share expense template
  * @param app 
  */
  public saveExpenseTemplate(app): void {
    app
      .post(this.controllerName + "saveExpenseTemplate",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(ExpenseTemplateRepository).saveExpenseTemplate(req.body).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method saveTemplate
  * @param app 
  */
  public saveTemplate(app): void {
    app
      .post(this.controllerName + "saveTemplate",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(TemplateRepository).saveTemplate(req.body).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method getListExpenseTemplate
  * @param app 
  */
  public getListExpenseTemplate(app): void {
    app
      .post(this.controllerName + "getListExpenseTemplate",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let pageIndex = req.body.pageIndex
          let pageSize = req.body.pageSize
          let operationID = req.body.operationID
          let isViewAll = req.body.isViewAll
          getCustomRepository(TemplateRepository).getListExpenseTemplate(pageIndex, pageSize, operationID, isViewAll).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method getCountExpenseTemplate
  * @param app 
  */
  public getCountExpenseTemplate(app): void {
    app
      .post(this.controllerName + "getCountExpenseTemplate",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let operationID = req.body.operationID
          let isViewAll = req.body.isViewAll
          getCustomRepository(TemplateRepository).getCountExpenseTemplate(operationID, isViewAll).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method getTemplateByID
  * @param app 
  */
  public getTemplateByID(app): void {
    app
      .post(this.controllerName + "getTemplateByID",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(TemplateRepository).getTemplateByID(req.body.ID).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method removeTemplate
  * @param app 
  */
  public removeTemplate(app): void {
    app
      .post(this.controllerName + "removeTemplate",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(TemplateRepository).removeTemplate(req.body.ID).then(
            qb => { res.send(qb) }
          )
        })
  }

  public onSearchTemplateByName(app): void {
    app
      .post(this.controllerName + "onSearchTemplateByName",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(TemplateRepository).onSearchTemplateByName(req.body.name).then(
            qb => { res.send(qb) }
          )
        })
  }

  //==================== share expense template controller =================
  /**
  * @method saveExpesneTemplate
  * @param app 
  */
  public getExpTemList(app): void {
    app
      .post(this.controllerName + "getExpTemList",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(ExpenseTemplateRepository).getExpTemList().then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method getShareExpenseTemplate
  * @param app 
  */
  public getShareExpenseTemplate(app): void {
    app
      .post(this.controllerName + "getShareExpenseTemplate",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let officeID = req.body.officeID
          let isViewAll = req.body.isViewAll
          getCustomRepository(ExpenseTemplateRepository).getShareExpenseTemplate(officeID, isViewAll).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method saveExpesneTemplate
  * @param app 
  */
  public removeExpenseTemplate(app): void {
    app
      .post(this.controllerName + "removeExpenseTemplate",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(ExpenseTemplateRepository).removeExpenseTemplate(req.body.ID).then(
            qb => { res.send(qb) }
          )
        })
  }

  public getExpenseTemplateByID(app): void {
    app
      .post(this.controllerName + "getExpenseTemplateByID",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(ExpenseTemplateRepository).getExpenseTemplateByID(req.body.ID).then(
            qb => { res.send(qb) }
          )
        })
  }

  getExportExpenseTemplate(app): void {
    app
      .post(this.controllerName + "getExportExpenseTemplate",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(ExpenseTemplateRepository).getExportExpenseTemplate().then(
            qb => { res.send(qb) }
          )
        })
  }

}