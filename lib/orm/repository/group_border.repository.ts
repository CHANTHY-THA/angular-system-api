import { EntityRepository, getCustomRepository, Repository } from 'typeorm';
import { Status } from '../../controller/base.controller';
import { ResponseBody } from './responseBody';
import { GroupBorder } from '../entity/group_border.entity';
import { GroupBorderTypeRepository } from './group_border.type.repository';

@EntityRepository(GroupBorder)
export class GroupBorderRepository extends Repository<GroupBorder> {
    async addGroupBorder(groupBorder: GroupBorder) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            this.addBorderType(groupBorder);
            await this.save(groupBorder);
            resBody.body = ["Success"];
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            resBody.status = Status.logic_error;
            resBody.body = [err.message];
            return await Promise.resolve(resBody);
        }
    }

    addBorderType(groupBorder: GroupBorder) {
        groupBorder.borderType.forEach((async ele => {
            ele.groupBorder = groupBorder;
            await getCustomRepository(GroupBorderTypeRepository).saveGroupBorderType(ele);
        }));
    }

    async getGroupBorderList(filter: FilterReportModel) {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            const res = await this.createQueryBuilder("groupBorder")
                .leftJoinAndSelect("groupBorder.borderType", "borderType")
                .leftJoinAndSelect("borderType.predata", "predata")
                .skip(filter.pageIndex)
                .take(filter.pageSize)
                // .where("groupBorder.isActive='1'")
                .getMany();
            resBody.body = res;
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }

    async getListGroupBorder() {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            const res = await this.createQueryBuilder("groupBorder")
                .leftJoinAndSelect("groupBorder.borderType", "borderType")
                .leftJoinAndSelect("borderType.predata", "predata")
                .where("groupBorder.isActive='1'")
                .getMany();
            resBody.body = res;
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }

    async getGroupBorderByName(filter: FilterReportModel) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const normalized = filter.criterial.toLowerCase().replace(/\s+/g, '');

            const result = await this.createQueryBuilder("groupBorder")
                .leftJoinAndSelect("groupBorder.borderType", "borderType")
                .leftJoinAndSelect("borderType.predata", "predata")
                .where("groupBorder.isActive='1'")

                .andWhere("REPLACE(LOWER(groupBorder.name), ' ', '') LIKE :pname", {
                    pname: `%${normalized}%`,
                })

                .getMany();
            resBody.body = result;
            resBody.status = Status.success;
            return await Promise.resolve(resBody);

        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }

    async deleteGroupBorderByID(id: number) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            await this.update({ ID: id }, { isActive: false })
            resBody.body = [Status.success];
            resBody.status = Status.success;
            return resBody;

        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return resBody;
        }
    }
}