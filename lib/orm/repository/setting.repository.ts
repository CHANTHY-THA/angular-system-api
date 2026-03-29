import { EntityRepository, Repository } from 'typeorm';
import { ResponseBody } from './responseBody';
import { Status } from '../../controller/base.controller';
import { Setting } from '../entity/setting.entity';

@EntityRepository(Setting)
export class SettingRepository extends Repository<Setting> {

    async saveSetting(setting: any) {
        let response = new ResponseBody();
        try {
            await this.save(setting)
            response.body = ["Success"];
            response.status = Status.success;
            return Promise.resolve(response);

        } catch (error) {
            response.body = [error.message];
            response.status = Status.logic_error;
            return Promise.resolve(response);
        }
    }

    async getSettingByPage(pageID: number, userID: number): Promise<any> {
        let response = new ResponseBody();
        try {
            const result = await this.createQueryBuilder("setting")
                .where("(setting.pageID = :pageID and setting.userID = :userID and setting.isActive = 1)",
                    { "pageID": pageID, "userID": userID })
                .getOne()

            response.body = [result];
            response.status = Status.success;
            return Promise.resolve(response);

        } catch (error) {
            response.status = Status.server_error;
            response.body = [error];
            return Promise.resolve(response);
        }
    }

    async getSettingByUser(userID: number): Promise<any> {
        let response = new ResponseBody();
        try {
            const result = await this.createQueryBuilder("setting")
                .where("(setting.userID = :userID and setting.isActive = 1)",
                    { "userID": userID })
                .getOne()

            response.body = [result];
            response.status = Status.success;
            return Promise.resolve(response);

        } catch (error) {
            response.status = Status.server_error;
            response.body = [error];
            return Promise.resolve(response);
        }
    }
}