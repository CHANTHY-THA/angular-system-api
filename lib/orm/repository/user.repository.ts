import { User } from '../entity/user';
import { EntityRepository, Repository, getRepository, getCustomRepository, QueryBuilder, getManager } from 'typeorm';
//import { DriverVehicleDetailRepository } from './vehicleDriver.repository';
import { Status } from '../../controller/base.controller';
import { ResponseBody } from './responseBody';
import { resolve } from 'path';
import { Department } from '../entity/department';
import { CryptoHelper } from '../../helper/crypto.helper';
// const bcrypt = require('bcrypt');
const bcrypt = require('bcryptjs');
const sale = 10;

/**
 * @Rina Chen
 */
@EntityRepository(User)
export class UserRepository extends Repository<User> {

    /**
     * @method findByUsername
     * @param userName 
     */
    findByUsername(userName: String): Promise<any> {
        try {
            return this.createQueryBuilder("user")
                .select("user.ID")
                .addSelect("user.userName")
                .addSelect("user.password")
                .where("username = :username and isActive=1", { username: userName })
                .getOne();
        } catch (error) {
            console.log("UserRepository -> findByUsername " + error)
            return Promise.resolve(error)
        }
    }

    /**
        * @method findUser
        * @param userName , pasword
        */
    findUser(_username: String, _password: String): Promise<any> {
        try {
            return this.createQueryBuilder("user")
                .select('user.ID')
                .addSelect('user.password')
                .innerJoinAndSelect("user.group", "group")
                .innerJoinAndSelect("user.office", "office")
                .where("username = :username and isActive=1", { username: _username })
                .getOne().then(q => {
                    let res: ResponseBody<any> = new ResponseBody()
                    res.body = [q]
                    res.status = Status.success
                    return Promise.resolve(res)
                })
                .catch(error => {
                    let resBody: ResponseBody<any> = new ResponseBody()
                    resBody.status = Status.server_error
                    resBody.body = [error.message]
                    return Promise.resolve(resBody);
                })

        } catch (error) {
            let resBody: ResponseBody<any> = new ResponseBody()
            resBody.status = Status.server_error
            resBody.body = [error.message]
            return Promise.resolve(resBody);
        }
    }

    /**
     * @method findUserByID
     * @param ID 
     */

    async findUserByID(ID: number): Promise<ResponseBody<any>> {
        const res = new ResponseBody<any>();

        try {
            const user = await this.createQueryBuilder('user')
                .leftJoinAndSelect('user.group', 'grp')
                .leftJoinAndSelect('user.office', 'office')
                .leftJoinAndSelect('user.position', 'position')

                .leftJoinAndSelect('grp.department', 'dept')
                .leftJoinAndSelect('dept.departmentType', 'deptType')

                .leftJoinAndSelect('grp.groupPermission', 'permission')
                .leftJoinAndSelect('permission.page', 'page')

                .leftJoinAndSelect('grp.border', 'border')
                .leftJoinAndSelect('border.borderType', 'borderType', 'borderType.isActive = 1')
                .leftJoinAndSelect('borderType.predata', 'predata')

                .leftJoinAndSelect('grp.groupDepartment', 'groupDept')
                .leftJoinAndSelect('groupDept.department', 'groupDeptDept')
                .leftJoinAndSelect('groupDeptDept.departmentType', 'groupDeptDeptType')

                .where('user.ID = :ID', { ID })
                .andWhere('user.isActive = 1')
                .getOne();

            if (!user) {
                res.status = Status.not_found;
                res.body = ['User not found'];
                return res;
            }

            res.status = Status.success;
            res.body = [user];
            return res;

        } catch (error) {
            console.error('UserRepository -> findUserByID', error);

            res.status = Status.server_error;
            res.body = [error.message];
            return res;
        }
    }

    // async findUserByID(ID: number) {
    //     let res: ResponseBody<any> = new ResponseBody();
    //     try {
    //         return this.createQueryBuilder("user")
    //             .leftJoinAndSelect("user.group", "group")
    //             .leftJoinAndSelect("user.office", "office")
    //             .leftJoinAndSelect("user.position", "position")
    //             .leftJoinAndSelect("group.department", "department")
    //             .leftJoinAndSelect("group.groupPermission", "permission")
    //             .leftJoinAndSelect("permission.page", "page")
    //             .leftJoinAndSelect("department.departmentType", "departmentType")
    //             .leftJoinAndSelect("group.border", "border")
    //             .leftJoinAndSelect("border.borderType", "borderType")
    //             .leftJoinAndSelect("group.groupDepartment", "groupDepartment")
    //             .leftJoinAndSelect("groupDepartment.department", "department")
    //             .leftJoinAndSelect("department.departmentType", "departmentType")

    //             .where("user.ID=:ID and user.isActive=1", { ID: ID })
    //             .getOne()
    //             .then(x => {
    //                 res.body = [x];
    //                 res.status = Status.success;
    //                 return Promise.resolve(res);
    //             }).catch(error => {
    //                 res.status = Status.server_error;
    //                 res.body = [error.message];
    //                 return Promise.resolve(res);
    //             })
    //     } catch (error) {
    //         console.log("UserRepository->findById " + error);
    //         res.status = Status.server_error;
    //         res.body = [error.message];
    //         return Promise.resolve(res);
    //     }
    // }

    /**
     * @method updateUser
     * @param user 
     */
    async updateUser(user: User): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const userRes = await this.update(user.ID, user)
            resBody.body = [userRes];
            resBody.status = Status.success;
            return Promise.resolve(resBody);

        } catch (error) {
            resBody.body = [error];
            resBody.status = Status.server_error;
            return Promise.resolve(resBody);
        }
    }

    /**
     * @method updateUsernamePassword
     * @param user : {ID:number,userName:string,password:any}
     */
    updateUsernamePassword(user: any) {
        let resBody: ResponseBody<String> = new ResponseBody()
        try {
            this.update(
                user.ID,
                {
                    userName: user.userName,
                    password: user.password
                }
            )
                .then(res => {
                    resBody.status = Status.success
                    resBody.body = ["1"]
                    return Promise.resolve(resBody)
                })
                .catch(err => {
                    resBody.status = Status.logic_error
                    resBody.body = [err.message]
                    return Promise.resolve(resBody)
                })
        }
        catch (error) {
            console.log("UserRepository->updateUsernamePassword " + error)
            resBody.body = [error]
            resBody.status = Status.server_error
            return Promise.resolve(resBody)
        }
    }


    /**
     * @method addUser
     * @param user 
     * 
     */
    addUser(user: User): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            // console.log(user.password)
            // user.password = CryptoHelper.decrypt_req(user.password)
            user.password = bcrypt.hashSync(user.password, sale);

            return getManager().transaction(transactionalEntityManager => {
                user.created = new Date()
                user.isActive = 1
                return this.save(user)
                    .then(res => {
                        resBody.status = Status.success
                        resBody.body = ["Succuss"]
                        return Promise.resolve(resBody)
                    })
                    .catch(err => {
                        resBody.status = Status.logic_error
                        resBody.body = [err.message]
                        return Promise.resolve(resBody)
                    })

            })
        }
        catch (error) {
            resBody.status = Status.server_error
            resBody.body = [error.message]
            return Promise.resolve(resBody)
        }
    }

    /**
        * @method getUserByGroups
        */
    getUserByGroups(groupID: number): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            resBody.status = Status.success
            return this.createQueryBuilder("user")
                .select("user.ID")
                .addSelect("user.firstName")
                .addSelect("user.lastName")
                .where("user.isActive=1 and user.groupID = :groupID", { groupID: groupID })
                .getMany().then(x => {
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

    /**
     * @method getListUserByPosition
     */
    getListUserByPosition(positionID: number): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            resBody.status = Status.success
            return this.createQueryBuilder("user")
                .select("user.ID")
                .addSelect("user.firstName")
                .addSelect("user.lastName")
                .addSelect("user.telephone1")
                .addSelect("user.telephone2")
                .where("user.isActive=1 and user.positionID = :positionID", { positionID: positionID })
                .getMany().then(x => {
                    let rr: ResponseBody<any> = new ResponseBody()
                    rr.body = x
                    rr.status = Status.success
                    return Promise.resolve(rr)
                })
                .catch(err => {
                    let rr: ResponseBody<any> = new ResponseBody()
                    rr.body = [err]
                    rr.status = Status.logic_error
                    return Promise.resolve(rr)
                });
        } catch (error) {
            console.log(error)
            resBody.status = Status.server_error
            resBody.body = [error]
            return Promise.resolve(resBody);
        }
    }

    /**
     * @method getListUserByPosition
     */
    getListUserOperation(operationID, isViewAll): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            resBody.status = Status.success
            return this.createQueryBuilder("user")
                .select("user.ID")
                .addSelect("user.firstName")
                .addSelect("user.lastName")

                .where("(user.isActive = 1 and :isViewAll=true)", { "isViewAll": isViewAll })
                .orWhere("(user.ID = :operationID and user.isActive = 1)", { "operationID": operationID })

                .getMany().then(x => {
                    let rr: ResponseBody<any> = new ResponseBody()
                    rr.body = x
                    rr.status = Status.success
                    return Promise.resolve(rr)
                })
                .catch(err => {
                    let rr: ResponseBody<any> = new ResponseBody()
                    rr.body = [err]
                    rr.status = Status.logic_error
                    return Promise.resolve(rr)
                });
        } catch (error) {
            console.log(error)
            resBody.status = Status.server_error
            resBody.body = [error]
            return Promise.resolve(resBody);
        }
    }

    /**
     * 
     * @method getAllListUser
     */
    getAllListUser(): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            resBody.status = Status.success
            return this.createQueryBuilder("user")
                .select("user.ID")
                .addSelect("user.firstName")
                .addSelect("user.lastName")

                .where("user.isActive=1 ")
                .getMany().then(x => {
                    let rr: ResponseBody<any> = new ResponseBody()
                    rr.body = x
                    rr.status = Status.success
                    return Promise.resolve(rr)
                })
                .catch(err => {
                    let rr: ResponseBody<any> = new ResponseBody()
                    rr.body = [err]
                    rr.status = Status.logic_error
                    return Promise.resolve(rr)
                });
        } catch (error) {
            console.log(error)
            resBody.status = Status.server_error
            resBody.body = [error]
            return Promise.resolve(resBody);
        }
    }

    async getListUsers(filter: FilterReportModel): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const result = await this.createQueryBuilder("user")
                .leftJoinAndSelect("user.office", "office")
                .leftJoinAndSelect("user.position", "position")
                .leftJoinAndSelect("user.group", "group")
                .leftJoinAndSelect("group.department", "department")

                .skip(filter.pageIndex)
                .take(filter.pageSize)
                // .where("user.isActive='1'")
                .orderBy("user.isActive", "DESC")
                .addOrderBy("user.ID", "DESC")
                .getMany();

            resBody.body = result;
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        }
    }

    public getListUsersByType(userType: number): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            resBody.status = Status.success
            return this.createQueryBuilder("user")
                .select("user.ID")
                .addSelect("user.userName")
                .where("user.isActive=1 and user.userType=:userType", { "userType": userType })
                .getMany().then(x => {
                    let rr: ResponseBody<any> = new ResponseBody()
                    rr.body = x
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

    /**
     * @@method getCountUsers
     */
    async getCountUsers(): Promise<any> {
        let res: ResponseBody<any> = new ResponseBody();
        try {
            const result = await this.createQueryBuilder("user")
                // .where("user.isActive='1'")
                .getCount();

            res.status = Status.success;
            res.body = [result];
            return await Promise.resolve(res);
        } catch (error) {
            res.status = Status.server_error;
            res.body = [error];
            return Promise.resolve(res);
        }
    }

    /**
     * @method removeUserByID
     * @param ID 
     */
    removeUserByID(ID) {
        try {
            return this.update(ID, {
                isActive: 0,
            }).then(x => {
                let affectedRows: any = x.raw.affectedRows

                let res: ResponseBody<any> = new ResponseBody()
                res.body = ["Removed"]
                res.status = Status.success
                // res.status = affectedRows == 1 ? Status.success : Status.logic_error
                return Promise.resolve(res)
            })
        } catch (error) {
            let res: ResponseBody<any> = new ResponseBody()
            res.status = Status.server_error
            res.body = [error]
            return Promise.resolve(res)
        }
    }

    async getUserByName(name: string): Promise<any> {
        let res: ResponseBody<any> = new ResponseBody();
        try {
            const result = await this.createQueryBuilder("user")
                .leftJoinAndSelect("user.office", "office")
                .leftJoinAndSelect("user.position", "position")
                .leftJoinAndSelect("user.group", "group")
                .leftJoinAndSelect("group.department", "department")
                .take(Number(process.env.limit_size))

                .where("(user.firstName like :firstName or user.lastName like :lastName or user.userName like :userName) and user.isActive = 1",
                    { "firstName": '%' + name + '%', "lastName": '%' + name + '%', "userName": '%' + name + '%' })
                .getMany();

            res.status = Status.success;
            res.body = result;
            return await Promise.resolve(res);
        } catch (error) {
            res.status = Status.server_error;
            res.body = [error];
            return Promise.resolve(res);
        }
    }

    /**
     * @method getListOperationBooking
     * Returns distinct active users who have active bookings,
     * filtered by: viewAll / self / department (own or joined group departments).
     */
    async getListOperationBooking(
        operationID: number,
        isDepartment: boolean,
        isViewAll: boolean,
        departmentList: number[]
    ): Promise<ResponseBody<any>> {
        const res = new ResponseBody<any>();
        // Guard: IN (:...list) throws a SQL error when list is empty
        const safeDepartmentList = departmentList?.length > 0 ? departmentList : [0];

        try {
            const users = await this.createQueryBuilder("user")
                .select(["user.ID", "user.lastName", "user.firstName"])
                .innerJoin("user.booking", "booking", "booking.isActive = 1")
                .leftJoin("user.group", "group")
                .leftJoin("group.department", "department")
                .where("user.isActive = 1")
                .andWhere(`(
                    (:isViewAll = true)
                    OR (user.ID = :operationID)
                    OR (:isDepartment = true AND department.ID IN (:...safeDepartmentList))
                )`, { isViewAll, operationID, isDepartment, safeDepartmentList })
                .distinct(true)
                .orderBy("user.firstName", "ASC")
                .getMany();

            res.status = Status.success;
            res.body = users;
        } catch (error) {
            res.status = Status.server_error;
            res.body = [error];
        }
        return res;
    }

    async getListOperationExpense(operationID: number, isViewAll: boolean): Promise<any> {
        let res: ResponseBody<any> = new ResponseBody();
        try {
            const result = await this.createQueryBuilder("user")
                .select("user.ID")
                .addSelect("user.lastName")
                .addSelect("user.firstName")
                .innerJoin("user.expense", "expense")

                .orderBy("user.ID", "DESC")
                .where("(user.isActive = 1 and expense.isActive = 1 and :isViewAll=true)",
                    { "isViewAll": isViewAll })

                .orWhere("((user.ID = :operationID or expense.ckoperationID = :ckoperationID) and user.isActive = 1 and expense.isActive = 1 and :isViewAll=false)",
                    { "operationID": operationID, "ckoperationID": operationID, "isViewAll": isViewAll })

                .getMany();

            res.status = Status.success;
            res.body = result;
            return await Promise.resolve(res);

        } catch (error) {
            res.status = Status.server_error;
            res.body = [error];
            return Promise.resolve(res);
        }
    }

    /**
    * @method getListOperationThcRequest
    * @param ID 
    */
    getListOperationThcRequest(operationID, isViewAll): Promise<any> {
        try {
            return this.createQueryBuilder("user")
                .select("user.ID")
                .addSelect("user.lastName")
                .addSelect("user.firstName")
                .innerJoin("user.thcrequest", "thcrequest")

                .orderBy("user.ID", "DESC")
                .where("(user.isActive = 1 and thcrequest.isActive = 1 and :isViewAll=true)",
                    { "isViewAll": isViewAll })
                .orWhere("(user.ID = :operationID and user.isActive = 1 and thcrequest.isActive = 1 and :isViewAll=false)",
                    { "operationID": operationID, "isViewAll": isViewAll })

                .getMany().then(x => {
                    let res: ResponseBody<any> = new ResponseBody()
                    res.status = Status.success
                    res.body = x
                    return Promise.resolve(res)
                })
        } catch (error) {
            let res: ResponseBody<any> = new ResponseBody()
            res.status = Status.server_error
            res.body = [error]
            return Promise.resolve(res)
        }
    }

    /**
    * @method getListOperationBilling
    * @param ID 
    */
    getListOperationBilling(operationID: any, departmentID: any, isDepartment: any, isViewAll: any): Promise<any> {
        try {
            return this.createQueryBuilder("user")
                .select("user.ID")
                .addSelect("user.lastName")
                .addSelect("user.firstName")
                .innerJoin("user.billing", "billing")
                .leftJoinAndSelect("user.group", "group")
                .leftJoinAndSelect("group.department", "department")
                .orderBy('user.firstName', 'ASC')

                .where("(user.isActive = 1 and billing.isActive = 1 and :isViewAll=true)",
                    { "isViewAll": isViewAll })
                .orWhere("(user.ID = :operationID and user.isActive = 1 and billing.isActive = 1 and :isViewAll=false)",
                    { "operationID": operationID, "isViewAll": isViewAll })
                .orWhere("(user.isActive = 1 and billing.isActive = 1 and department.ID = :departmentID and :isDepartment=true)",
                    { "departmentID": departmentID, "isDepartment": isDepartment })

                .getMany().then(x => {
                    let res: ResponseBody<any> = new ResponseBody()
                    res.status = Status.success
                    res.body = x
                    return Promise.resolve(res)
                })
        } catch (error) {
            let res: ResponseBody<any> = new ResponseBody()
            res.status = Status.server_error
            res.body = [error]
            return Promise.resolve(res)
        }
    }

    /**
    * @method getListUserDutyTax
    * @param ID 
    */
    getListUserDutyTax(filter: FilterReportModel): Promise<any> {
        try {
            return this.createQueryBuilder("user")
                .select("user.ID")
                .addSelect("user.lastName")
                .addSelect("user.firstName")
                .innerJoin("user.dutyTax", "dutyTax")
                .leftJoinAndSelect("user.group", "group")
                .leftJoinAndSelect("group.department", "department")
                .orderBy('user.firstName', 'ASC')

                .where("(user.isActive = 1 and dutyTax.isActive = 1 and :isViewAll=true)",
                    { "isViewAll": filter.isViewAll })
                .orWhere("(user.ID = :userID and user.isActive = 1 and dutyTax.isActive = 1 and :isViewAll=false)",
                    { "userID": filter.userID, "isViewAll": filter.isViewAll })
                .orWhere("(user.isActive = 1 and dutyTax.isActive = 1 and department.ID = :departmentID and :isDepartment=true)",
                    { "departmentID": filter.departmentID, "isDepartment": filter.isDepartment })

                .getMany().then(x => {
                    let res: ResponseBody<any> = new ResponseBody()
                    res.status = Status.success
                    res.body = x
                    return Promise.resolve(res)
                })
        } catch (error) {
            let res: ResponseBody<any> = new ResponseBody()
            res.status = Status.server_error
            res.body = [error]
            return Promise.resolve(res)
        }
    }

    async getListUserPaymentVoucher(filter: FilterReportModel): Promise<any> {
        let res: ResponseBody<any> = new ResponseBody();
        try {            
            const result = await this.createQueryBuilder("user")
                .select("user.ID")
                .addSelect("user.lastName")
                .addSelect("user.firstName")
                .innerJoin("user.paymentVoucher", "paymentVoucher")
                .leftJoinAndSelect("user.group", "group")
                .leftJoinAndSelect("group.department", "department")
                .orderBy('user.firstName', 'ASC')

                .where("(user.ID = :userID and user.isActive = 1 and paymentVoucher.isActive = 1 and :isViewAll=false)",
                    { "userID": filter.userID, "isViewAll": filter.isViewAll })

                .orWhere("(user.isActive = 1 and paymentVoucher.isActive = 1 and :isViewAll=true)",
                    { "isViewAll": filter.isViewAll })

                .orWhere("(user.isActive = 1 and paymentVoucher.isActive = 1 and department.ID = :departmentID and :isDepartment=true)",
                    { "departmentID": filter.departmentID, "isDepartment": filter.isDepartment })

                .getMany();

            res.status = Status.success;
            res.body = result;
            return await Promise.resolve(res);
        } catch (error) {
            res.status = Status.server_error;
            res.body = [error];
            return Promise.resolve(res);
        }
    }

    getListUserContainerCost(filter: FilterReportModel): Promise<any> {
        let res: ResponseBody<any> = new ResponseBody();
        try {
            return this.createQueryBuilder("user")
                .select("user.ID")
                .addSelect("user.lastName")
                .addSelect("user.firstName")
                .innerJoin("user.containerCost", "containerCost")
                .leftJoinAndSelect("user.group", "group")
                .leftJoinAndSelect("group.department", "department")
                .orderBy('user.firstName', 'ASC')

                .where("(user.isActive = 1 and containerCost.isActive = 1 and :isViewAll=true)",
                    { "isViewAll": filter.isViewAll })

                .orWhere("(user.ID = :userID and user.isActive = 1 and containerCost.isActive = 1 and :isViewAll=false)",
                    { "userID": filter.userID, "isViewAll": filter.isViewAll })

                .orWhere("(user.isActive = 1 and containerCost.isActive = 1 and department.ID = :departmentID and :isDepartment=true)",
                    { "departmentID": filter.departmentID, "isDepartment": filter.isDepartment })

                .getMany().then(x => {
                    res.status = Status.success;
                    res.body = x;
                    return Promise.resolve(res);
                })

        } catch (error) {
            res.status = Status.server_error;
            res.body = [error];
            return Promise.resolve(res);
        }
    }

    // change user password
    async updatePassword(ID: any, oldPassword: any, dbPassword: any, newPassword: any, expirationDate: Date): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            newPassword = bcrypt.hashSync(newPassword, sale);
            if (bcrypt.compareSync(oldPassword, dbPassword) || oldPassword == dbPassword) {
                try {
                    await this.update({ ID: ID },
                        {
                            password: newPassword,
                            expirationDate: expirationDate
                        });
                    resBody.status = Status.success;
                    resBody.body = ["Success"];
                    return await Promise.resolve(resBody);
                } catch (err) {
                    resBody.status = Status.logic_error;
                    resBody.body = [err.message];
                    return await Promise.resolve(resBody);
                }

            } else {
                resBody.body = ["Old password incorrect!"]
                resBody.status = Status.server_error
                return Promise.resolve(resBody)
            }

        }
        catch (error) {
            resBody.body = [error]
            resBody.status = Status.server_error
            return Promise.resolve(resBody)
        }
    }

    // reset user password
    async resetPassword(ID, newPassword): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            newPassword = bcrypt.hashSync(newPassword, sale);
            try {
                const res = await this.update({ ID: ID }, { password: newPassword });
                resBody.status = Status.success;
                resBody.body = ["Success"];
                return await Promise.resolve(resBody);

            } catch (err) {
                resBody.status = Status.logic_error;
                resBody.body = [err.message];
                return await Promise.resolve(resBody);
            }

        } catch (error) {
            resBody.body = [error]
            resBody.status = Status.server_error
            return Promise.resolve(resBody)
        }
    }

    async changePassword(ID: number, oldPassword: any, newPassword: any, expirationDate: any): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            let userRes = await this.findUserByID(ID);
            let foundUser = userRes.body[0] as User;

            if (!foundUser || (!bcrypt.compareSync(oldPassword, foundUser.password) && foundUser.password != oldPassword)) {
                resBody.status = Status.logic_error;
                resBody.body = ["Your old password is incorrect!"];
                return await Promise.resolve(resBody);
            }

            newPassword = bcrypt.hashSync(newPassword, sale);
            await this.update({ ID: ID },
                {
                    password: newPassword,
                    expirationDate: expirationDate
                });
            resBody.status = Status.success;
            resBody.body = ["Success"];
            return await Promise.resolve(resBody);

        } catch (err) {
            resBody.status = Status.logic_error;
            resBody.body = [err.message];
            return await Promise.resolve(resBody);
        }
    }

    async getApproveUserByID(ID: number): Promise<ResponseBody<any>> {
        const resBody = new ResponseBody<any>();
        try {
            const result = await this.createQueryBuilder('user')
                .select([
                    'user.ID',
                    'user.firstName',
                    'user.lastName'
                ])
                .where('user.ID = :ID', { ID })
                .andWhere('user.isActive = :active', { active: 1 })
                .getOne();

            if (!result) {
                resBody.status = Status.not_found;
                resBody.body = null;
                return resBody;
            }

            resBody.status = Status.success;
            resBody.body = [result];
            return resBody;

        } catch (error) {
            resBody.status = Status.logic_error;
            resBody.body = error;
            return resBody;
        }
    }

}