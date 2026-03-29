import { baseController } from './base.controller';
import { getCustomRepository } from 'typeorm';
import { Request, Response } from 'express';
import { TruckRepository } from '../orm/repository/truck.repository';
export class TruckController extends baseController {
    constructor() {
        super()
        this.controllerName = "/Truck/"
    }

    /**
   * @method getListTruckByDriver
   * @param app 
   */
    public getListTruckByDriver(app): void {
        app
            .post(this.controllerName + "getListTruckByDriver",
                (req, res, next) => {
                    this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
                },
                (req: Request, res: Response) => {
                    getCustomRepository(TruckRepository).getListTruckByDriver().then(
                        qb => { res.send(qb) }
                    )
                })
    }

    public getTruckList(app) {
        app.post(this.controllerName + "getTruckList",
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all])
            },
            (req: Request, res: Response) => {
                getCustomRepository(TruckRepository).getTruckList(req.body).then(
                    qb => { res.send(qb) }
                )
            })
    }

    public getCountTrucks(app) {
        app
            .post(this.controllerName + "getCountTrucks",
                (req, res, next) => {
                    this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
                },
                (req: Request, res: Response) => {
                    getCustomRepository(TruckRepository).getCountTrucks().then(
                        qb => { res.send(qb) }
                    )
                })
    }

    /**
     * @method getAllTruck
     */

    public getAllTruck(app) {
        app
            .post(this.controllerName + "getAllTruck",
                (req, res, next) => {
                    this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
                },
                (req: Request, res: Response) => {
                    getCustomRepository(TruckRepository).getAllTruck().then(
                        qb => { res.send(qb) }
                    )
                })
    }

    /**
     * @method getAllTruck
     */

    public saveTruck(app) {
        app
            .post(this.controllerName + "saveTruck",
                (req, res, next) => {
                    this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
                },
                (req: Request, res: Response) => {
                    getCustomRepository(TruckRepository).saveTruck(req.body).then(
                        qb => { res.send(qb) }
                    )
                })
    }

    public getTruckByPlateNo(app) {
        app.get(this.controllerName + "getTruckByPlateNo/:plateNo",
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all])
            },
            (req: Request, res: Response) => {
                let plateNo = req.params.plateNo;
                getCustomRepository(TruckRepository).getTruckByPlateNo(plateNo).then(
                    qb => { res.send(qb) }
                )
            })
    }

    public getTruckByID(app) {
        app.get(this.controllerName + "getTruckByID/:id",
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all])
            },
            (req: Request, res: Response) => {
                getCustomRepository(TruckRepository).getTruckByID(parseInt(req.params.id)).then(
                    qb => { res.send(qb) }
                )
            })
    }

    public removeTruck(app) {
        app.delete(this.controllerName + "removeTruck/:id",
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all])
            },
            (req: Request, res: Response) => {
                getCustomRepository(TruckRepository).removeTruck(parseInt(req.params.id)).then(
                    qb => { res.send(qb) }
                )
            })
    }
}