import { EntityRepository, Repository } from 'typeorm';
import { ResponseBody } from './responseBody';
import { Status } from '../../controller/base.controller';
import { BillingSubBooking } from '../entity/billing_sub_booking.entity';

@EntityRepository(BillingSubBooking)
export class BillingSubBookingRepository extends Repository<BillingSubBooking> {

    async saveSubBooking(subBooking: any) {
        let response = new ResponseBody();
        return await this.save(subBooking)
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