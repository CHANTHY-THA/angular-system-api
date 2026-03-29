import { EntityRepository, Repository } from 'typeorm';
import { ResponseBody } from './responseBody';
import { Status } from '../../controller/base.controller';
import { BillingServiceContainer } from '../entity/billing_service_container.entity';

@EntityRepository(BillingServiceContainer)
export class BillingServiceContainerRepository extends Repository<BillingServiceContainer> {

    async saveServiceContainers(serviceContainers: BillingServiceContainer[]): Promise<ResponseBody<any>> {
        const response = new ResponseBody<any>();
        return await this.save(serviceContainers)
            .then(() => {
                response.body = ['Success'];
                response.status = Status.success;
                return Promise.resolve(response);
            })
            .catch(error => {
                response.body = [error.message];
                response.status = Status.logic_error;
                return Promise.resolve(response);
            });
    }

    async getServiceContainerByServiceID(serviceID: number): Promise<ResponseBody<any>> {
        const response = new ResponseBody<any>();
        try {
            const result = await this.createQueryBuilder('sc')
                .leftJoinAndSelect('sc.container', 'container')
                .where('sc.serviceID = :serviceID', { serviceID })
                .andWhere('sc.isActive = 1')
                .getMany();
            response.body = result;
            response.status = Status.success;
            return Promise.resolve(response);
        } catch (error) {
            response.body = [error.message];
            response.status = Status.logic_error;
            return Promise.resolve(response);
        }
    }

    async deleteServiceContainerByServiceID(serviceID: number): Promise<ResponseBody<any>> {
        const response = new ResponseBody<any>();
        return await this.createQueryBuilder()
            .update(BillingServiceContainer)
            .set({ isActive: 0 })
            .where('serviceID = :serviceID', { serviceID })
            .execute()
            .then(() => {
                response.body = ['Success'];
                response.status = Status.success;
                return Promise.resolve(response);
            })
            .catch(error => {
                response.body = [error.message];
                response.status = Status.logic_error;
                return Promise.resolve(response);
            });
    }
}
