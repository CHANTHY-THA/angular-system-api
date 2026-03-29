import { EntityRepository, Repository, getCustomRepository } from 'typeorm';
import { Status } from '../../controller/base.controller';
import { ResponseBody } from './responseBody';
import { Group } from '../entity/group.entity';
import { PermissionRepository } from './permission.repository';
import { GroupDepartmentRepository } from './group_department.repository';

@EntityRepository(Group)
export class GroupRepository extends Repository<Group> {

    async getListGroups(pageIndex, pageSize) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const res = await this.createQueryBuilder("group")
                .skip(pageIndex)
                .take(pageSize)
                .orderBy("group.created", "DESC")
                .where("group.status='1'")
                .getMany();
            resBody.body = res;
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            resBody.body = [err.message];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }

    async addGroup(grp: Group) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            await getCustomRepository(GroupDepartmentRepository).saveGroupDepartment(grp.groupDepartment);
            const res = await this.save(grp);
            resBody.body = [res];
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            resBody.status = Status.logic_error;
            resBody.body = [err.message];
            return await Promise.resolve(resBody);
        }
    }

    /**
   * @@method getCountGroups
   */
    getCountGroups(): Promise<any> {

        try {
            return this.createQueryBuilder("group").getCount().then(
                x => {
                    let res: ResponseBody<any> = new ResponseBody()
                    res.status = Status.success
                    res.body = [x]
                    return Promise.resolve(res)
                }
            )
        } catch (error) {
            let res: ResponseBody<any> = new ResponseBody()
            res.status = Status.server_error
            res.body = [error]
            return Promise.resolve(res)
        }
    }

    async getGroupByDepartmentID(departmentID: number) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const result = await this.createQueryBuilder("group")
                .where("group.departmentID = :departmentID", { departmentID })
                .andWhere("group.status = 1")
                .andWhere("(group.isDisabled = false OR group.isDisabled IS NULL)")
                .orderBy("group.group", "ASC")
                .getMany();
            resBody.body = result;
            resBody.status = Status.success;
            return resBody;
        } catch (err) {
            resBody.status = Status.logic_error;
            resBody.body = [err.message];
            return resBody;
        }
    }

    updateGroupPermission(grp: Group) {
        let resBody: ResponseBody<any> = new ResponseBody()
        return this.update({ ID: grp.ID }, { group: grp.group, status: grp.status }).then(res => {
            return getCustomRepository(PermissionRepository).updatePermission(grp.groupPermission)
                .then(res => {
                    console.log(res)
                    resBody.body = ["1"]
                    resBody.status = Status.success
                    return Promise.resolve(resBody);
                })
        })
            .catch(err => {
                resBody.status = Status.logic_error
                resBody.body = [err.message]
                return Promise.resolve(resBody);
            })
    }

    /**
     * @method getPermissionByGroupID
     * @param groupID 
     */
    async getPermissionByGroupID(groupID) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const result = await this.createQueryBuilder("group")
                .innerJoinAndSelect("group.groupPermission", "permission")
                .innerJoinAndSelect("permission.page", "page")
                .leftJoinAndSelect("group.groupDepartment", "groupDepartment")
                .leftJoinAndSelect("groupDepartment.department", "department")

                .where("group.ID = :ID", { ID: groupID })
                .getMany()

            resBody.body = result;
            resBody.status = Status.success;
            return Promise.resolve(resBody);
        } catch (error) {
            console.log(error);
            resBody.status = Status.server_error;
            resBody.body = [error];
            return Promise.resolve(resBody);;
        }
    }

    async getGroupByName(name: string) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const result = await this.createQueryBuilder("groupQuery")
                .where("REPLACE(lower(groupQuery.group),' ','') like :groupName and groupQuery.status = 1",
                    { "groupName": "%" + name.toLowerCase().replace(/\s+/g, "") + "%" })
                .getMany()

            if (!result) {
                resBody.status = Status.not_found;
                resBody.body = null;
                return resBody;
            }

            resBody.body = result;
            resBody.status = Status.success;
            return Promise.resolve(resBody);
        } catch (error) {
            console.log(error);
            resBody.status = Status.server_error;
            resBody.body = [error];
            return Promise.resolve(resBody);;
        }
    }

    async deleteGroup(ID: number) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            await this.update({ ID: ID }, { status: 0 });
            resBody.body = ["Success"];
            resBody.status = Status.success;
            return Promise.resolve(resBody);
        } catch (error) {
            console.log(error);
            resBody.status = Status.server_error;
            resBody.body = [error];
            return Promise.resolve(resBody);
        }
    }

}