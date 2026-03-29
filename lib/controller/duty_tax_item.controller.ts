import { getCustomRepository } from "typeorm";
import { baseController } from "./base.controller";
import { Request, Response } from "express";
import { DutyTaxItemRepository } from "../orm/repository/duty_tax_item.repository";

export class DutyTaxItemController extends baseController {
    constructor() {
        super();
        this.controllerName = "/dutyTax/"
    }

    public saveDutyTaxService(app): void {
        app.post(this.controllerName + "saveDutyTaxService",
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all])
            },
            (req: Request, res: Response) => {
                getCustomRepository(DutyTaxItemRepository).saveDutyTaxService(req.body).then(
                    qb => { res.send(qb) }
                )
            }
        )
    }

    public getDutyTaxServiceByID(app): void {
        app.get(this.controllerName + "getDutyTaxServiceByID/:id",
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all])
            },
            (req: Request, res: Response) => {
                getCustomRepository(DutyTaxItemRepository).getDutyTaxServiceByID(parseInt(req.params.id)).then(
                    qb => { res.send(qb) }
                )
            }
        )
    }

    public getDutyTaxServiceByName(app): void {
        app.get(this.controllerName + "getDutyTaxServiceByName/:name",
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all])
            },
            (req: Request, res: Response) => {
                getCustomRepository(DutyTaxItemRepository).getDutyTaxServiceByName(req.params.name).then(
                    qb => { res.send(qb) }
                )
            }
        )
    }

    public getAllDutyTaxItem(app): void {
        app.post(this.controllerName + "getAllDutyTaxItem",
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all])
            },
            (req: Request, res: Response) => {
                getCustomRepository(DutyTaxItemRepository).getAllDutyTaxItem().then(
                    qb => { res.send(qb) }
                )
            }
        )
    }

    public getListDutyTaxItem(app): void {
        app.post(this.controllerName + "getListDutyTaxItem",
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all])
            },
            (req: Request, res: Response) => {
                getCustomRepository(DutyTaxItemRepository).getListDutyTaxItem(req.body).then(
                    qb => { res.send(qb) }
                )
            }
        )
    }

    public getCountDutyTaxService(app): void {
        app.post(this.controllerName + "getCountDutyTaxService",
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all])
            },
            (req: Request, res: Response) => {
                getCustomRepository(DutyTaxItemRepository).getCountDutyTaxService(req.body).then(
                    qb => { res.send(qb) }
                )
            }
        )
    }

    public removeDutyTaxServiceByID(app): void {
        app.post(this.controllerName + "removeDutyTaxServiceByID",
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all])
            },
            (req: Request, res: Response) => {
                getCustomRepository(DutyTaxItemRepository).removeDutyTaxServiceByID(req.body).then(
                    qb => { res.send(qb) }
                )
            }
        )
    }
}