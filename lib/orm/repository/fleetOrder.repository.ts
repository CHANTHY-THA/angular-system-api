
import { ResponseBody } from './responseBody';
import { EntityRepository, Repository } from 'typeorm';
import { Status } from '../../controller/base.controller';
import { FleetOrder } from '../entity/fleetOrder.entity';

@EntityRepository(FleetOrder)
export class FleetOrderRepository extends Repository<FleetOrder> {
    resBody: ResponseBody<any> = new ResponseBody();

    async onSaveFleetOrder(fleetOrder: any) {
        try {
            await this.save(fleetOrder)
            this.resBody.status = Status.success;
            this.resBody.body = [Status.success];
            return Promise.resolve(this.resBody);

        } catch (error) {
            this.resBody.status = Status.server_error;
            this.resBody.body = [error.message];
            return Promise.resolve(this.resBody);
        }
    }

    async findOrderByOrderID(order_id: string) {
        try {
            const result = await this.createQueryBuilder("order")
                .where("order.isActive=1 and order.order_id= :order_id", { order_id: order_id })
                .getMany()

            this.resBody.status = Status.success;
            this.resBody.body = result;
            return Promise.resolve(this.resBody);

        } catch (error) {
            this.resBody.status = Status.server_error;
            this.resBody.body = [error.message];
            return Promise.resolve(this.resBody);
        }
    }

    async findOrderByMessageID(chat_id: string, message_id: string) {
        try {
            const result = await this.createQueryBuilder("order")
                .where("order.isActive=1 and order.chat_id= :chat_id and order.message_id= :message_id", {
                    chat_id: chat_id, message_id: message_id
                })
                .getMany()

            this.resBody.status = Status.success;
            this.resBody.body = result;
            return Promise.resolve(this.resBody);

        } catch (error) {
            this.resBody.status = Status.server_error;
            this.resBody.body = [error.message];
            return Promise.resolve(this.resBody);
        }
    }
    
    async deleteOrderByID(id: number) {
        try {
            const result = await this.delete({ id: id });            
            this.resBody.status = Status.success;
            this.resBody.body = [result];
            return Promise.resolve(this.resBody);
        } catch (error) {
            this.resBody.status = Status.server_error;
            this.resBody.body = [error.message];
            return Promise.resolve(this.resBody);
        }
    }
}