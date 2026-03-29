import { baseController } from './base.controller';
import { getCustomRepository } from 'typeorm';
import { Request, Response } from 'express';
import { FleetViewRepository } from '../orm/repository/fleet_view.repository';
export class FleetViewController extends baseController {
    constructor() {
        super()
        this.controllerName = "/fleetView/"
    }

    addFleetView(app) {
        app.post(this.controllerName + "addFleetView",
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
            },
            (req: Request, res: Response) => {
                getCustomRepository(FleetViewRepository).addFleetView(req.body).then(
                    qb => { res.send(qb) }
                )
            })
    }

    getFleetViewByID(app) {
        app.post(this.controllerName + "getFleetViewByID",
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
            },
            (req: Request, res: Response) => {
                getCustomRepository(FleetViewRepository).getFleetViewByID(req.body.ID).then(
                    qb => { res.send(qb) }
                )
            })
    }

}