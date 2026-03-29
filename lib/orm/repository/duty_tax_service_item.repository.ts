import { EntityRepository, Repository } from "typeorm";
import { ResponseBody } from "./responseBody";
import { Status } from "../../controller/base.controller";
import { DutyTaxServiceItem } from "../entity/duty_tax_service_item.entity";

@EntityRepository(DutyTaxServiceItem)
export class DutyTaxServiceItemRepository extends Repository<DutyTaxServiceItem> {

    async saveDutyTaxService(dutyTaxService: any) {
        let response = new ResponseBody();
        console.log(dutyTaxService);
        
        return await this.save(dutyTaxService)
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