import { EntityRepository, Repository } from 'typeorm';
import { ResponseBody } from './responseBody';
import { Status } from '../../controller/base.controller';
import { VoucherServiceItem } from '../entity/voucher-service-item.entity';

@EntityRepository(VoucherServiceItem)
export class VoucherServiceItemRepository extends Repository<VoucherServiceItem> {

    async saveVoucherService(voucherService) {
        let response = new ResponseBody();
        return await this.save(voucherService)
            .then(() => {
                response.body = ["Success"];
                response.status = Status.success;
                return Promise.resolve(response);
            })
            .catch(error => {
                response.body = [error.message];
                response.status = Status.logic_error;
                return Promise.resolve(response);
            })
    }


}