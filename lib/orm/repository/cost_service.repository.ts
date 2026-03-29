import { EntityRepository, Repository, getCustomRepository } from "typeorm";
import { ResponseBody } from "./responseBody";
import { Status } from "../../controller/base.controller";
import { CostService } from "../entity/container_cost_service.entity";

@EntityRepository(CostService)
export class CostServiceRepository extends Repository<CostService> {

    async saveCostService(costService) {
        let response = new ResponseBody();
        return await this.save(costService)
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
