import { EntityRepository, Repository } from 'typeorm';
import { ResponseBody } from './responseBody';
import { Status } from '../../controller/base.controller';
import { ExchangeRateHistory } from '../entity/exchange_rate_history.entity';

@EntityRepository(ExchangeRateHistory)
export class ExchangeRateHistoryRepository extends Repository<ExchangeRateHistory> {

    async saveExchangeHistory(exchangeHistory: any) {
        let response = new ResponseBody();
        return await this.save(exchangeHistory)
            .then(() => {
                response.body = ["Success"];
                response.status = Status.success;
                return response;
            })
            .catch(error => {
                response.body = [error.message];
                response.status = Status.logic_error;
                return response;
            })
    }

    async getExchangeHistoryList(pageIndex: number, pageSize: number): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const res = await this.createQueryBuilder("history")
                .orderBy("history.ID", "DESC")
                .skip(pageIndex)
                .take(pageSize)

                .where("history.isActive = 1")
                .getMany();
            resBody.body = res;
            resBody.status = Status.success;
            return await Promise.resolve(resBody);

        } catch (error) {
            resBody.status = Status.server_error;
            resBody.body = [error];
            return await Promise.resolve(resBody);
        }
    }

    async getCountExchangeRateHistory(): Promise<any> {
         let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const res = await this.createQueryBuilder("history")
                .where("history.isActive = 1")
                .getCount();
          
            resBody.status = Status.success;
            resBody.body = [res];
            return await Promise.resolve(resBody);
        } catch (error) {
            resBody.status = Status.server_error;
            resBody.body = [error];
            return await Promise.resolve(resBody);
        }
    }

    async getExchangeRateByDate(dateFilter: any): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const res = await this.createQueryBuilder("history")
                .orderBy("history.ID", "DESC")
                .where("(history.isActive = 1 and (date(history.createdDate) = :dateFilter))",
                    { "dateFilter": dateFilter }
                )
                .getOne();
            resBody.status = Status.success;
            resBody.body = [res];
            return await Promise.resolve(resBody);

        } catch (error) {
            resBody.status = Status.server_error;
            resBody.body = [error];
            return await Promise.resolve(resBody);
        }
    }

    async removeExchangeRateHistoryByID(id: number): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            await this.update({ ID: id }, { isActive: false })
            resBody.body = [Status.success];
            resBody.status = Status.success;
            return await Promise.resolve(resBody);

        } catch (error) {
            resBody.status = Status.server_error;
            resBody.body = [error];
            return await Promise.resolve(resBody);
        }
    }

}