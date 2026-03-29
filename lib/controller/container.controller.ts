import { Request, Response } from "express";
import { baseController } from './base.controller';
import { getCustomRepository } from 'typeorm';
import { ContainerRepository } from '../orm/repository/container.repository';
import { EWOULDBLOCK } from "constants";

export class ContainerController extends baseController {

  constructor() {
    super()
    this.controllerName = "/Container/"
  }

  /**
  * @method saveContainer
  * @param app 
  */
  public saveContainer(app): void {
    app
      .post(this.controllerName + "saveContainer",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let container = req.body
          getCustomRepository(ContainerRepository).saveContainer(container).then(
            qb => { res.send(qb) }
          )
        })
  }

  public saveDataImport(app): void {
    app.post(this.controllerName + "saveDataImport",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all])
      },
      (req: Request, res: Response) => {
        let container = req.body.dataImport;
        let type = req.body.type;
        getCustomRepository(ContainerRepository).saveDataImport(container, type).then(
          qb => { res.send(qb) }
        )
      })
  }

  /**
 * @method saveTheContainer
 * @param app 
 */
  public saveTheContainer(app): void {
    app
      .post(this.controllerName + "saveTheContainer",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let container = req.body
          getCustomRepository(ContainerRepository).saveTheContainer(container).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
   * @method getListContainers
   * @param app
   */
  public getListContainers(app): void {
    app.post(
      this.controllerName + 'getListContainers',
      (req, res, next) => this.mddileWare.authori_attr(req, res, next, [this.roles_all]),
      async (req: Request, res: Response) => {
        const result = await getCustomRepository(ContainerRepository).getListContainers(req.body);
        res.send(result);
      }
    );
  }

  /**
   * 
   * @param app 
   * @method removeContainerByID
   */
  removeContainerByID(app): void {
    app
      .post(this.controllerName + "removeContainerByID",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let containerID = req.body.containerID
          getCustomRepository(ContainerRepository).removeContainerByID(containerID).then(
            qb => { res.send(qb) }
          )
        })

  }

  /**
   * 
   * @param app 
   * @method removeContainer
   */
  removeContainer(app): void {
    app
      .post(this.controllerName + "removeContainer",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let containerID = req.body.containerID
          getCustomRepository(ContainerRepository).removeContainer(containerID).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
   * @method getContainerByID
   * @param app 
   */
  public getContainerByID(app): void {
    app
      .post(this.controllerName + "getContainerByID",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let containerID = req.body.containerID
          getCustomRepository(ContainerRepository).getContainerByID(containerID).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
   * @method getContainerByName
   * @param app 
   */
  public getContainerByName(app): void {
    app
      .post(this.controllerName + "getContainerByName",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let criterial = req.body.criterial
          getCustomRepository(ContainerRepository).getContainerByName(criterial).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
   * @method getMultiDropByContainers
   * @param app 
   */
  public getMultiDropByContainers(app): void {
    app
      .post(this.controllerName + "getMultiDropByContainers",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let containerID = req.body.containerID
          let isActive = req.body.isActive
          getCustomRepository(ContainerRepository).getMultiDropByContainers(containerID, isActive).then(
            qb => { res.send(qb) }
          )
        })
  }


  /**
  * @method saveMultiDelivery
  * @param app 
  */
  public saveMultiDelivery(app): void {
    app
      .post(this.controllerName + "saveMultiDelivery",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let multiDelivery = req.body
          getCustomRepository(ContainerRepository).saveMultiDelivery(multiDelivery).then(
            qb => { res.send(qb) }
          )
        })
  }
  /**
   * @method getContainerFiler
   * @param app
   */
  public getContainerFiler(app): void {
    app.post(
      this.controllerName + 'getContainerFiler',
      (req, res, next) => this.mddileWare.authori_attr(req, res, next, [this.roles_all]),
      async (req: Request, res: Response) => {
        const result = await getCustomRepository(ContainerRepository).getContainerFiler(req.body);
        res.send(result);
      }
    );
  }


  /**
  * @method getExportContainer
  * @param app 
  */
  public getExportContainer(app): void {
    app
      .post(this.controllerName + "getExportContainer",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let filterModel = req.body as FilterReportModel
          getCustomRepository(ContainerRepository).getExportContainer(filterModel).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
* @method onUpdateStatusContainer
* @param app 
*/
  public onUpdateStatusContainer(app): void {
    app
      .post(this.controllerName + "onUpdateStatusContainer",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let container = req.body
          getCustomRepository(ContainerRepository).onUpdateStatusContainer(container).then(
            qb => { res.send(qb) }
          )
        })
  }

  getBookingNotification(app): void {
    app
      .post(this.controllerName + "getBookingNotification",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(ContainerRepository).getBookingNotification(req.body).then(
            qb => { res.send(qb) }
          )
        })
  }

  getContainerByStatusFilter(app): void {
    app.post(this.controllerName + "getContainerByStatusFilter",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all])
      },
      (req: Request, res: Response) => {
        getCustomRepository(ContainerRepository).getContainerByStatusFilter(req.body).then(
          qb => { res.send(qb) }
        )
      })
  }

  onAssignBizPartner(app): void {
    app.post(this.controllerName + "onAssignBizPartner",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all])
      },
      (req: Request, res: Response) => {
        getCustomRepository(ContainerRepository).onAssignBizPartner(req.body).then(
          qb => { res.send(qb) }
        )
      })
  }

  onUpdateContainerBizPartner(app): void {
    app.post(this.controllerName + "onUpdateContainerBizPartner",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all])
      },
      (req: Request, res: Response) => {
        getCustomRepository(ContainerRepository).onUpdateContainerBizPartner(req.body).then(
          qb => { res.send(qb) }
        )
      })
  }

}