import { baseController } from './base.controller';
import { getCustomRepository } from 'typeorm';
import { Request, Response } from 'express';
import { GroupBorderRepository } from '../orm/repository/group_border.repository';

export class GroupBorderController extends baseController {
    constructor() {
        super()
        this.controllerName = "/groupBorder/"
    }

    addGroupBorder(app) {
        app.post(this.controllerName + "addGroupBorder",
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
            },
            (req: Request, res: Response) => {
                getCustomRepository(GroupBorderRepository).addGroupBorder(req.body).then(
                    qb => { res.send(qb) }
                )
            })
    }

    getGroupBorderList(app): void {
        app.post(this.controllerName + "getGroupBorderList",
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
            }
            , (req: Request, res: Response) => {
                getCustomRepository(GroupBorderRepository).getGroupBorderList(req.body)
                    .then(qb => {
                        res.send(qb)
                    })
            })
    }

    getListGroupBorder(app): void {
        app.get(this.controllerName + "getListGroupBorder",
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
            }
            , (req: Request, res: Response) => {
                getCustomRepository(GroupBorderRepository).getListGroupBorder()
                    .then(qb => {
                        res.send(qb)
                    })
            })
    }

    getGroupBorderByName(app): void {
        app.post(this.controllerName + "getGroupBorderByName",
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
            }
            , (req: Request, res: Response) => {
                getCustomRepository(GroupBorderRepository).getGroupBorderByName(req.body)
                    .then(qb => {
                        res.send(qb)
                    })
            })
    }

    deleteGroupBorderByID(app): void {
        app.delete(this.controllerName + "deleteGroupBorderByID/:id",
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
            }
            , (req: Request, res: Response) => {
                getCustomRepository(GroupBorderRepository).deleteGroupBorderByID(parseInt(req.params.id))
                    .then(qb => {
                        res.send(qb)
                    })
            })
    }

}