import { EntityRepository, Repository } from 'typeorm';
import { Status } from '../../controller/base.controller';
import { ResponseBody } from './responseBody';
import { Department } from '../entity/department';

@EntityRepository(Department)
export class DepartmentRepository extends Repository<Department> {

    async addDepartment(grp: Department) {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            return this.save(grp).then(res => {
                resBody.body = ["1"]
                resBody.status = Status.success
                return Promise.resolve(resBody);
            })
        } catch (err) {
            resBody.status = Status.logic_error
            resBody.body = [err.message]
            return Promise.resolve(resBody)
        }
    }

    async getAllListDepartments() {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            return this.find({ "status": 1 }).then(res => {
                resBody.body = res
                resBody.status = Status.success
                return Promise.resolve(resBody);
            })
        } catch (err) {
            resBody.status = Status.logic_error
            resBody.body = [err.message]
            return Promise.resolve(resBody)
        }
    }

    async getListDepartment(pageIndex, pageSize) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            return this.createQueryBuilder("department")
                .leftJoinAndSelect("department.departmentType", "departmentType")
                .take(pageSize)
                .skip(pageIndex)
                .where("department.status = 1")
                .getMany()
                .then(x => {
                    resBody.body = x;
                    resBody.status = Status.success;
                    return Promise.resolve(resBody);
                })
                .catch(err => {
                    resBody.body = [err];
                    resBody.status = Status.logic_error;
                    return Promise.resolve(resBody);
                });
        } catch (error) {
            console.log(error)
            resBody.status = Status.server_error
            resBody.body = [error]
            return Promise.resolve(resBody);
        }
    }

    async getCountDepartment() {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            return this.createQueryBuilder("department")
                .where("department.status = 1")
                .getCount()
                .then(res => {
                    resBody.body = [res];
                    resBody.status = Status.success;
                    return Promise.resolve(resBody);
                })
        } catch (err) {
            resBody.status = Status.logic_error;
            resBody.body = [err.message];
            return Promise.resolve(resBody);
        }
    }

    async updateDepartment(grp: Department) {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            return await this.update({ ID: grp.ID }, grp).then(res => {
                resBody.body = ["1"]
                resBody.status = Status.success
                return Promise.resolve(resBody);
            })
        } catch (err) {
            resBody.status = Status.logic_error
            resBody.body = [err.message]
            return Promise.resolve(resBody)
        }
    }

    /**
     * @method getPermissionByGroupID
     * @param departmentID 
     */
    getDepartmentByID(departmentID) {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            resBody.status = Status.success
            console.log(departmentID)
            return this.createQueryBuilder("department")
                .innerJoinAndSelect("department.group", "group")
                .where("department.ID = :ID", { ID: departmentID })
                .getMany().then(x => {
                    console.log(x)
                    let rr: ResponseBody<any> = new ResponseBody()
                    rr.body = x
                    rr.status = Status.success
                    return Promise.resolve(rr)
                })
                .catch(err => {
                    let rr: ResponseBody<any> = new ResponseBody()
                    rr.body = [err]
                    rr.status = Status.success
                    return Promise.resolve(rr)
                });
        } catch (error) {
            console.log(error)
            resBody.status = Status.server_error
            resBody.body = [error]
            return Promise.resolve(resBody);
        }
    }

    // async addMoreGroupIntoDepartment(department:Department,newGroup:Group){
    //     console.log(department)
    //     console.log(newGroup)

    //     let resBody:ResponseBody<any> =new ResponseBody()
    //     try {
    //         return  await getCustomRepository(GroupRepository).addGroup(newGroup).then(res=>{
    //             getConnection()
    //                .createQueryBuilder()
    //                .relation(Department, "groups")
    //               .of(department)
    //               .add(newGroup)

    //             resBody.body = ["1"]
    //             resBody.status = Status.success
    //              return Promise.resolve(resBody);   
    //        });
    //     } catch (err) {
    //           resBody.status = Status.logic_error
    //           resBody.body = [err.message]
    //           return Promise.resolve(resBody)
    //     }

    // }

    //    async  addDepartment(grp:Department){
    //         console.log(grp)
    //         let resBody:ResponseBody<any> =new ResponseBody()
    //           try {
    //             return  getCustomRepository(PermissionRepository).addPermission(grp.groups[0].groupPermission)
    //                         .then(res=>{
    //                             console.log(res)
    //                             if(res.status==Status.success){
    //                                 return  getCustomRepository(GroupRepository).addGroup(grp.groups[0])
    //                                        .then(res=>{
    //                                         console.log(res)
    //                                              if(res.status==Status.success){
    //                                                     return this.save(grp) .then(res=>{
    //                                                             resBody.body = ["1"]
    //                                                             resBody.status = Status.success
    //                                                             return Promise.resolve(resBody);
    //                                                     })
    //                                                }
    //                                             })
    //                                         }
    //                               })
    //             resBody.body = ["1"]
    //                                                             resBody.status = Status.success
    //                                                              return Promise.resolve(resBody);
    //           } catch (err) {
    //                 resBody.status = Status.logic_error
    //                 resBody.body = [err.message]
    //                 return Promise.resolve(resBody)
    //           }
    //     }

    async getDepartmentByName(name: string) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const result = await this.createQueryBuilder("department")
                .where("REPLACE(lower(department.name),' ','') like :dpName and department.status = 1",
                    { "dpName": "%" + name.toLowerCase().replace(/\s+/g, "") + "%" })
                .getMany()

            if (!result) {
                resBody.status = Status.not_found;
                resBody.body = null;
                return resBody;
            }

            resBody.body = result;
            resBody.status = Status.success;
            return Promise.resolve(resBody);
        } catch (err) {
            resBody.status = Status.logic_error;
            resBody.body = [err.message];
            return Promise.resolve(resBody);
        }
    }

    async deleteDepartmentByID(ID: number) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            await this.update({ ID: ID }, { status: 0 });
            resBody.body = ["Success"];
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            resBody.status = Status.logic_error;
            resBody.body = [err.message];
            return Promise.resolve(resBody);
        }
    }

}