import { getCustomRepository } from "typeorm";
import { baseController } from "./base.controller";
import { DutyTaxRequestRepository } from "../orm/repository/duty_tax.repository";
import { Request, Response } from "express";

export class DutyTaxRequestController extends baseController {
    constructor() {
        super();
        this.controllerName = "/dutyTax/"
    }

    public saveDutyTaxRequest(app): void {
        app.post(this.controllerName + "saveDutyTaxRequest",
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all])
            },
            (req: Request, res: Response) => {
                let dutyTaxRequest = req.body;
                getCustomRepository(DutyTaxRequestRepository).saveDutyTaxRequest(dutyTaxRequest).then(
                    qb => { res.send(qb) }
                )
            }
        )
    }

    public getDutyTaxRequestList(app): void {
        app.post(this.controllerName + "getDutyTaxRequestList",
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all])
            },
            (req: Request, res: Response) => {
                getCustomRepository(DutyTaxRequestRepository).getDutyTaxRequestList(req.body).then(
                    qb => { res.send(qb) }
                )
            }
        )
    }

    public getCountDutyTaxRequest(app): void {
        app.post(this.controllerName + "getCountDutyTaxRequest",
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all])
            },
            (req: Request, res: Response) => {
                getCustomRepository(DutyTaxRequestRepository).getCountDutyTaxRequest(req.body).then(
                    qb => { res.send(qb) }
                )
            }
        )
    }

    public getDutyTaxByID(app): void {
        app.get(this.controllerName + "getDutyTaxByID/:id",
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
            },
            (req: Request, res: Response) => {
                const id = parseInt(req.params.id);
                getCustomRepository(DutyTaxRequestRepository).getDutyTaxByID(id).then(
                    qb => { res.send(qb); }
                ).catch(error => {
                    res.status(500).send({ error: "An error occurred while fetching the duty tax by ID." });
                });
            }
        );
    }

    public getDutyTaxByBookingID(app): void {
        app.get(this.controllerName + "getDutyTaxByBookingID/:id",
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
            },
            (req: Request, res: Response) => {
                const id = parseInt(req.params.id);
                getCustomRepository(DutyTaxRequestRepository).getDutyTaxByBookingID(id).then(
                    qb => { res.send(qb); }
                )
            }
        );
    }

    public removeDutyTaxByID(app): void {
        app.delete(this.controllerName + "removeDutyTaxByID/:id",
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
            },
            (req: Request, res: Response) => {
                const id = parseInt(req.params.id);
                getCustomRepository(DutyTaxRequestRepository).removeDutyTaxByID(id).then(
                    qb => { res.send(qb); }
                )
            }
        );
    }

    public getDutyTaxRequestByFile(app): void {
        app.post(this.controllerName + "getDutyTaxRequestByFile",
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
            },
            (req: Request, res: Response) => {
                getCustomRepository(DutyTaxRequestRepository).getDutyTaxRequestByFile(req.body).then(
                    qb => { res.send(qb); }
                )
            }
        );
    }

    getDutyTaxRequestByFilter(app): void {
        app.post(this.controllerName + "getDutyTaxRequestByFilter",
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
            },
            (req: Request, res: Response) => {
                getCustomRepository(DutyTaxRequestRepository).getDutyTaxRequestByFilter(req.body).then(
                    qb => { res.send(qb); }
                )
            }
        );
    }

    updateDutyTaxRequest(app): void {
        app.post(this.controllerName + "updateDutyTaxRequest",
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
            },
            (req: Request, res: Response) => {
                getCustomRepository(DutyTaxRequestRepository).updateDutyTaxRequest(req.body).then(
                    qb => { res.send(qb); }
                )
            }
        );
    }

    getCountDutyTaxRequestByFilter(app): void {
        app.post(this.controllerName + "getCountDutyTaxRequestByFilter",
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
            },
            (req: Request, res: Response) => {
                getCustomRepository(DutyTaxRequestRepository).getCountDutyTaxRequestByFilter(req.body).then(
                    qb => { res.send(qb); }
                )
            }
        );
    }

    getSummaryDutyTaxReport(app): void {
        app.post(this.controllerName + "getSummaryDutyTaxReport",
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
            },
            (req: Request, res: Response) => {
                getCustomRepository(DutyTaxRequestRepository).getSummaryDutyTaxReport(req.body).then(
                    qb => { res.send(qb); }
                )
            }
        );
    }

    public getDutyTaxReport(app): void {
        app.post(this.controllerName + "getDutyTaxReport",
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
            },
            (req: Request, res: Response) => {
                getCustomRepository(DutyTaxRequestRepository).getDutyTaxReport(req.body).then(
                    qb => { res.send(qb); }
                )
            }
        );
    }
}