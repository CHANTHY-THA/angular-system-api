import { DryportfieldRepository } from "../orm/repository/dryport.repository";
import { getCustomRepository } from "typeorm";
import { baseController } from "./base.controller";
import { Request, Response } from 'express';

export class DryportFieldController extends baseController {
    constructor() {
        super()
        this.controllerName = "/dryport/"
    }

    saveDryPort(app): void {
        app.post(this.controllerName + "saveDryPort",
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
            },
            (req: Request, res: Response) => {
                getCustomRepository(DryportfieldRepository).saveDryPort(req.body).then(
                    qb => { res.send(qb) }
                )
            })
    }

    getAllDryPortList(app): void {
        app
            .post(this.controllerName + "getAllDryPortList",
                (req, res, next) => {
                    this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
                },
                (req: Request, res: Response) => {
                    getCustomRepository(DryportfieldRepository).getAllDryPortList().then(
                        qb => { res.send(qb) }
                    )
                })
    }

    getDryPortList(app): void {
        app
            .post(this.controllerName + "getDryPortList",
                (req, res, next) => {
                    this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
                },
                (req: Request, res: Response) => {
                    getCustomRepository(DryportfieldRepository).getDryPortList(req.body).then(
                        qb => { res.send(qb) }
                    )
                })
    }

    getCountDryPort(app): void {
        app
            .post(this.controllerName + "getCountDryPort",
                (req, res, next) => {
                    this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
                },
                (req: Request, res: Response) => {
                    getCustomRepository(DryportfieldRepository).getCountDryPort().then(
                        qb => { res.send(qb) }
                    )
                })
    }

    getDryPortByID(app): void {
        app.get(this.controllerName + "getDryPortByID/:id",
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
            },
            (req: Request, res: Response) => {
                let id = parseInt(req.params.id);
                getCustomRepository(DryportfieldRepository).getDryPortByID(id).then(
                    qb => { res.send(qb) }
                )
            })
    }

    getDryPortByName(app): void {
        app.get(this.controllerName + "getDryPortByName/:name",
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
            },
            (req: Request, res: Response) => {
                let name = req.params.name;
                getCustomRepository(DryportfieldRepository).getDryPortByName(name).then(
                    qb => { res.send(qb) }
                )
            })
    }

    removeDryPortByID(app): void {
        app.delete(this.controllerName + "removeDryPortByID/:id",
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
            },
            (req: Request, res: Response) => {
                let id = parseInt(req.params.id);
                getCustomRepository(DryportfieldRepository).removeDryPortByID(id).then(
                    qb => { res.send(qb) }
                )
            })
    }



}

