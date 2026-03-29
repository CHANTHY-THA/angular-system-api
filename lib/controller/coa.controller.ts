import { baseController } from './base.controller';
import { Request, Response } from "express";
import { getCustomRepository } from 'typeorm';
import { CoaRepository } from '../orm/repository/coa.repository';

export class CoaController extends baseController {

  constructor() {
    super()
    this.controllerName = "/coa/"
  }

  saveCoa(app): void {
    app
      .post(this.controllerName + "saveCoa",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(CoaRepository).saveCoa(req.body).then(
            qb => { res.send(qb) }
          )
        })
  }

  getAllCoas(app): void {
    app
      .post(this.controllerName + "getAllCoas",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(CoaRepository).getAllCoas().then(
            qb => { res.send(qb) }
          )
        })
  }

  getCoaList(app): void {
    app
      .post(this.controllerName + "getCoaList",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(CoaRepository).getCoaList(req.body).then(
            qb => { res.send(qb) }
          )
        })
  }

  getCountCoa(app): void {
    app
      .post(this.controllerName + "getCountCoa",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(CoaRepository).getCountCoa().then(
            qb => { res.send(qb) }
          )
        })
  }

  getCoaByAccountCode(app): void {
    app
      .post(this.controllerName + "getCoaByAccountCode",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let code = req.body.code
          getCustomRepository(CoaRepository).getCoaByAccountCode(code).then(
            qb => { res.send(qb) }
          )
        })
  }

  removeCoaByID(app): void {
    app.post(this.controllerName + "removeCoaByID",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
      },
      (req: Request, res: Response) => {
        getCustomRepository(CoaRepository).removeCoaByID(req.body.ID).then(
          qb => { res.send(qb) }
        )
      })
  }

  getCoaByFilter(app): void {
    app.post(this.controllerName + "getCoaByFilter",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
      },
      (req: Request, res: Response) => {
        getCustomRepository(CoaRepository).getCoaByFilter(req.body).then(
          qb => { res.send(qb) }
        )
      })
  }

  importCoa(app): void {
    app.post(this.controllerName + "importCoa",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
      },
      (req: Request, res: Response) => {
        getCustomRepository(CoaRepository).importCoa(req.body.rows).then(
          qb => { res.send(qb) }
        )
      })
  }

  getCoaByID(app): void {
    app.post(this.controllerName + "getCoaByID",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
      },
      (req: Request, res: Response) => {
        getCustomRepository(CoaRepository).getCoaByID(req.body.ID).then(
          qb => { res.send(qb) }
        )
      })
  }
}