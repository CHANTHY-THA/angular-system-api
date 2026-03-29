import { baseController } from './base.controller';
import { getCustomRepository } from 'typeorm';
import { Request, Response } from 'express';
import { DepartmentRepository } from '../orm/repository/department.repository';
export class DepartmentController extends baseController {
    constructor() {
        super()
        this.controllerName = "/department/"
    }

    /**
     * @method getDepartmentByID
     * @param app 
     * 
     */
    getDepartmentByID(app) {
        app.post(this.controllerName + "getDepartmentByID",
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
            },
            (req: Request, res: Response) => {
                let departmentID = req.body.departmentID
                getCustomRepository(DepartmentRepository).getDepartmentByID(departmentID).then(
                    qb => { res.send(qb) }
                )
            })
    }


    /**
     * @method addNewGroupPermission
     * @param app 
     * 
     */
    addDepartment(app) {
        app.post(this.controllerName + "addDepartment",
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
            },
            (req: Request, res: Response) => {
                let department = req.body
                getCustomRepository(DepartmentRepository).addDepartment(department).then(
                    qb => {
                        console.log(qb)
                        res.send(qb)
                    }
                )
            })
    }


    /**
     * @method addNewGroupPermission
     * @param app 
     * 
     */
    getAllListDepartments(app) {
        app.post(this.controllerName + "getAllListDepartments",
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
            },
            (req: Request, res: Response) => {
                getCustomRepository(DepartmentRepository).getAllListDepartments().then(
                    qb => {
                        console.log(qb)
                        res.send(qb)
                    }
                )
            })
    }

    /**
     * @method getListDepartment
     * @param app 
     * 
     */
    getListDepartment(app) {
        app.post(this.controllerName + "getListDepartment",
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
            },
            (req: Request, res: Response) => {
                let pageIndex = req.body.pageIndex;
                let pageSize = req.body.pageSize;
                getCustomRepository(DepartmentRepository).getListDepartment(pageIndex, pageSize).then(
                    qb => {
                        console.log(qb)
                        res.send(qb)
                    }
                )
            })
    }

    getCountDepartment(app) {
        app.post(this.controllerName + "getCountDepartment",
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
            },
            (req: Request, res: Response) => {
                getCustomRepository(DepartmentRepository).getCountDepartment().then(
                    qb => {
                        res.send(qb)
                    }
                )
            })
    }


    /**
   * @method addNewGroupPermission
   * @param app 
   * 
   */
    updateDepartment(app) {
        app.post(this.controllerName + "updateDepartment",
            //     passport.authenticate('bearer', { session: false }),
            (req: Request, res: Response) => {
                let department = req.body
                getCustomRepository(DepartmentRepository).updateDepartment(department).then(
                    qb => {
                        console.log(qb)
                        res.send(qb)
                    }
                )
            })
    }



    /**
   * @method addNewGroupPermission
   * @param app 
   * 
   */
    // addMoreGroupIntoDepartment(app){
    //     app
    //     .post(this.controllerName+"addMoreGroupIntoDepartment",
    //       // passport.authenticate('bearer', { session: false }),
    //         (req: Request, res: Response) => {  
    //         let departmentID = req.body.departmentID
    //         let newGroup = req.body.newGroup
    //         getCustomRepository(DepartmentRepository).addMoreGroupIntoDepartment(departmentID,newGroup).then(
    //             qb =>{
    //                 console.log(qb)
    //                 res.send(qb)}
    //         ) 
    //      })  
    // }

    getDepartmentByName(app): void {
        app.get(this.controllerName + "getDepartmentByName/:name",
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all])
            },
            (req: Request, res: Response) => {
                getCustomRepository(DepartmentRepository).getDepartmentByName(req.params.name).then(
                    qb => { res.send(qb) }
                )
            })
    }

    deleteDepartmentByID(app) {
        app.delete(this.controllerName + "deleteDepartmentByID/:ID",
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
            },
            (req: Request, res: Response) => {
                getCustomRepository(DepartmentRepository).deleteDepartmentByID(parseInt(req.params.ID)).then(
                    qb => { res.send(qb) }
                )
            })
    }

}