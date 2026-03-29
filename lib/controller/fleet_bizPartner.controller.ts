import { baseController } from './base.controller';
import { Request, Response } from "express";
import { getCustomRepository } from 'typeorm';
import { FleetBizPartnerRepository } from '../orm/repository/fleet_bizPartner.repository';

export class FleetBizPartnerController extends baseController {
  constructor() {
    super()
    this.controllerName = "/fleetBizPartner/"
  }

  // public API 
  getFleetContainerByServiceID(app): void {
    app.post(this.controllerName + "getFleetContainerByServiceID", (req: Request, res: Response) => {
      getCustomRepository(FleetBizPartnerRepository).getFleetContainerByServiceID(req.body.serviceID).then(
        qb => { res.send(qb) }
      )
    })
  }

  onConfirmFleetContainer(app) {
    app.post(this.controllerName + "onConfirmFleetContainer", (req: Request, res: Response) => {
      getCustomRepository(FleetBizPartnerRepository).onConfirmFleetContainer(req.body).then(
        qb => { res.send(qb) }
      )
    })
  }

  onRejectFleetContainer(app) {
    app.post(this.controllerName + "onRejectFleetContainer", (req: Request, res: Response) => {
      getCustomRepository(FleetBizPartnerRepository).onRejectFleetContainer(req.body).then(
        qb => { res.send(qb) }
      )
    })
  }

  onRejectFleetPlan(app) {
    app.post(this.controllerName + "onRejectFleetPlan", (req: Request, res: Response) => {
      getCustomRepository(FleetBizPartnerRepository).onRejectFleetPlan(req.body).then(
        qb => { res.send(qb) }
      )
    })
  }

  // private API
  onSaveFleetBizPartner(app) {
    app
      .post(this.controllerName + "onSaveFleetBizPartner",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(FleetBizPartnerRepository).onSaveFleetBizPartner(req.body).then(
            qb => { res.send(qb) }
          )
        })
  }

  onUpdateFleetBizPartner(app) {
    app
      .post(this.controllerName + "onUpdateFleetBizPartner",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(FleetBizPartnerRepository).onUpdateFleetBizPartner(req.body).then(
            qb => { res.send(qb) }
          )
        })
  }

  getFleetBizPartnerList(app) {
    app.post(this.controllerName + "getFleetBizPartnerList",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(FleetBizPartnerRepository).getFleetBizPartnerList(req.body).then(
            qb => { res.send(qb) }
          )
        })
  }

  getFleetBizPartnerByID(app) {
    app
      .post(this.controllerName + "getFleetBizPartnerByID",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let ID = req.body.ID;
          getCustomRepository(FleetBizPartnerRepository).getFleetBizPartnerByID(ID).then(
            qb => { res.send(qb) }
          )
        })
  }

  removeFleetBizPartnerByID(app) {
    app
      .post(this.controllerName + "removeFleetBizPartnerByID",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let ID = req.body.ID;
          getCustomRepository(FleetBizPartnerRepository).removeFleetBizPartnerByID(ID).then(
            qb => { res.send(qb) }
          )
        })
  }

  getFleetBizPartnerBySearch(app) {
    app
      .post(this.controllerName + "getFleetBizPartnerBySearch",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(FleetBizPartnerRepository).getFleetBizPartnerBySearch(req.body).then(
            qb => { res.send(qb) }
          )
        })
  }

  getFleetBizPartnerByFilter(app) {
    app
      .post(this.controllerName + "getFleetBizPartnerByFilter",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(FleetBizPartnerRepository).getFleetBizPartnerByFilter(req.body).then(
            qb => { res.send(qb) }
          )
        })
  }

  checkDataExist(app) {
    app
      .post(this.controllerName + "checkDataExist",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(FleetBizPartnerRepository).checkDataExist(req.body).then(
            qb => { res.send(qb) }
          )
        })
  }

}