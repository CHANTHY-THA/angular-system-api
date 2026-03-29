import { EntityRepository, Repository, getCustomRepository } from "typeorm";
import { CostServiceItem } from "../entity/cost_service_item.entity";
import { ResponseBody } from "./responseBody";
import { Status } from "../../controller/base.controller";

@EntityRepository(CostServiceItem)
export class CostServiceItemRepository extends Repository<CostServiceItem> {

  async createdCostServiceItem(costServiceItemRequest: CostServiceItem) {
    let resBody: ResponseBody<any> = new ResponseBody();

    try {
      const savedCostServiceItem = await this.save(costServiceItemRequest);
      resBody.body = [savedCostServiceItem];
      resBody.status = Status.success;
      return Promise.resolve(resBody);
    } catch (error) {
      console.log(error);
      resBody.status = Status.server_error;
      resBody.body = [error];
      return Promise.resolve(resBody);
    }
  }

  async getListOfCostServiceItem() {
    const resBody: ResponseBody<any> = new ResponseBody();
    try {
      const result = await this.createQueryBuilder("costServiceItem")
        .where("costServiceItem.isActive = :active", { active: 1 })
        .getMany();

      resBody.body = result;
      resBody.status = Status.success;
      return resBody;
    } catch (error) {
      console.log("Error in getListOfCostServiceItem:", error);
      resBody.status = Status.server_error;
      resBody.body = [error];
      return resBody;
    }
  }

  async deleteCostServiceItemByID(ID: number) {
    const resBody: ResponseBody<any> = new ResponseBody();
    try {
      const result = await this.createQueryBuilder()
        .update("tblCostServiceItem")
        .set({ isActive: 0 })
        .where("ID = :ID", { ID: ID })
        .execute();

      resBody.body = [result];
      resBody.status = Status.success;
      return resBody;

    } catch (error) {
      console.log(error.message);
      resBody.status = Status.server_error;
      resBody.body = [error];
      return resBody;
    }
  }

  async getCostServiceItemByID(ID: number) {
    const resBody: ResponseBody<any> = new ResponseBody();

    try {
      const result = await this.createQueryBuilder("item")
        .where("item.ID = :ID", { ID })
        .andWhere("item.isActive = 1")
        .getOne();

      resBody.body = [result];
      resBody.status = Status.success;
      return resBody;

    } catch (error) {
      console.log(error.message);
      resBody.status = Status.server_error;
      resBody.body = [error];
      return resBody;
    }
  }


  async filterCostServiceItemByDate(filter: FilterReportModel) {
    const resBody: ResponseBody<any> = new ResponseBody();

    try {
      const { fromDate, toDate } = filter;

      const dateTo = new Date(toDate);
      dateTo.setDate(dateTo.getDate() + 1);

      const result = await this.createQueryBuilder("item")
        .where("item.isActive = 1")
        .andWhere("item.createdDate >= :fromDate AND item.createdDate < :toDateAdjusted", {
          fromDate: new Date(fromDate),
          toDateAdjusted: dateTo
        })
        .orderBy("item.createdDate", "DESC")
        .getMany();

      resBody.body = result;
      resBody.status = Status.success;
      return resBody;

    } catch (error) {
      console.log(error.message);
      resBody.status = Status.server_error;
      resBody.body = [error];
      return resBody;
    }
  }

}