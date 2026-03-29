import { baseController } from './base.controller';
import { Request, Response } from "express";
import { getCustomRepository } from 'typeorm';
import { ServiceOperationRepository } from '../orm/repository/service_operation.repository';

export class ServiceOperationController extends baseController {

  constructor() {
    super()
    this.controllerName = "/serviceoperation/"
  }

  /**
* @method saveServiceOperations
* @param app 
*/
  public saveServiceOperation(app) {
    app
      .post(this.controllerName + "saveServiceOperation",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(ServiceOperationRepository).saveServiceOperation(req.body)
            .then(
              qb => { res.send(qb) }
            )
        })
  }

  /**
  * @method getAllserviceOperation
  * @param app 
  */
  public getListserviceOperations(app): void {
    app
      .post(this.controllerName + "getListserviceOperations",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let pageIndex = req.body.pageIndex
          let pageSize = req.body.pageSize
          getCustomRepository(ServiceOperationRepository).getListserviceOperations(pageIndex, pageSize).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method getAllserviceOperation
  * @param app 
  */
  public getAllListserviceOperations(app): void {
    app
      .post(this.controllerName + "getAllListserviceOperations",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(ServiceOperationRepository).getAllListserviceOperations().then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method getCountServiceOperations
  * @param app 
  */
  public getCountServiceOperations(app): void {
    app
      .post(this.controllerName + "getCountServiceOperations",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(ServiceOperationRepository).getCountServiceOperations()
            .then(
              qb => { res.send(qb) }
            )
        })
  }



  /**
* @method getServiceOperationByID
* @param app 
*/
  public getServiceOperationByID(app): void {
    app
      .post(this.controllerName + "getServiceOperationByID",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let sopID = req.body.sopID
          getCustomRepository(ServiceOperationRepository).getServiceOperationByID(sopID).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
* @method getServiceOperationByName
* @param app 
*/
  public getServiceOperationByName(app): void {
    app
      .post(this.controllerName + "getServiceOperationByName",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let serviceName = req.body.serviceName
          getCustomRepository(ServiceOperationRepository).getServiceOperationByName(serviceName).then(
            qb => { res.send(qb) }
          )
        })
  }

  removeServiceOperation(app): void {
    app
      .post(this.controllerName + "removeServiceOperation",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let sopID = req.body.sopID
          getCustomRepository(ServiceOperationRepository).removeServiceOperation(sopID).then(
            qb => { res.send(qb) }
          )
        })
  }
}