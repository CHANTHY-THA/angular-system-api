import { EntityRepository, Repository, getCustomRepository } from "typeorm";
import { ContainerCost } from "../entity/container_cost.entity";
import { ResponseBody } from "./responseBody";
import { Status } from "../../controller/base.controller";
import { ContainerRepository } from "./container.repository";
import { CostServiceRepository } from "./cost_service.repository";

@EntityRepository(ContainerCost)
export class ContainerCostRepository extends Repository<ContainerCost> {

  async saveContainerCost(containerCostRequest: ContainerCost) {
    const resBody: ResponseBody<any> = new ResponseBody();

    try {
      const savedCost = await this.save(containerCostRequest);

      if (containerCostRequest.costServices?.length) {
        containerCostRequest.costServices = containerCostRequest.costServices.map(service => ({
          ...service,
          costID: service.costID ?? savedCost.ID
        }));

        await getCustomRepository(CostServiceRepository)
          .saveCostService(containerCostRequest.costServices);
      }

      if (containerCostRequest.containerID) {
        await getCustomRepository(ContainerRepository).update(
          { ID: containerCostRequest.containerID as any },
          { cost: savedCost as any }
        );
      }

      resBody.body = [savedCost];
      resBody.status = Status.success;
      return resBody;

    } catch (error) {
      console.error(error);
      resBody.status = Status.server_error;
      resBody.body = [error.message ?? error];
      return resBody;
    }
  }

  async onUpdateContainerCostStatus(cost: ContainerCost) {
    let resBody: ResponseBody<any> = new ResponseBody();
    try {
      await this.update({ ID: cost.ID },
        {
          statusID: cost.statusID,
          paidByID: cost.paidByID,
          paidDate: cost.paidDate,
          modifyBy: cost.modifyBy,
          modifyDate: cost.modifyDate
        });

      resBody.body = [Status.success];
      resBody.status = Status.success;
      return Promise.resolve(resBody);

    } catch (error) {
      console.log(error);
      resBody.status = Status.server_error;
      resBody.body = [error];
      return Promise.resolve(resBody);
    }
  }

  async getContainerCostByID(id: number) {
    let resBody: ResponseBody<any> = new ResponseBody();
    try {
      const result = await this.createQueryBuilder("cost")
        .leftJoinAndSelect("cost.status", "status")
        .leftJoinAndSelect("cost.costServices", "costServices")
        .leftJoinAndSelect("costServices.costServiceItem", "costServiceItem")
        .leftJoinAndSelect("cost.container", "container")
        .leftJoinAndSelect("container.truck", "truck")
        .leftJoinAndSelect("container.bizpartner", "bizpartner")

        .where("cost.ID = :id and cost.isActive = 1", { id: id })
        .getOne();

      resBody.body = [result];
      resBody.status = Status.success;
      return Promise.resolve(resBody);
    } catch (error) {
      console.log(error);
      resBody.status = Status.server_error;
      resBody.body = [error];
      return Promise.resolve(resBody);
    }
  }

  async getListOfContainerCost(
    page: number = 1,
    limit: number = 10,
    containerID?: number
  ) {
    let resBody: ResponseBody<any> = new ResponseBody();
    try {
      const skip = (page - 1) * limit;

      // Build where condition
      const whereCondition: any = { isActive: 1 };
      if (containerID) {
        whereCondition.containerID = containerID;
      }

      // Get container costs with pagination
      const [containerCosts, total] = await this.findAndCount({
        where: whereCondition,
        order: { createdDate: "DESC" },
        skip: skip,
        take: limit,
      });

      resBody.body = [
        {
          data: containerCosts,
          total: total,
          page: page,
          limit: limit,
          totalPages: Math.ceil(total / limit),
        },
      ];
      resBody.status = Status.success;
      return Promise.resolve(resBody);
    } catch (error) {
      console.log(error);
      resBody.status = Status.server_error;
      resBody.body = [error];
      return Promise.resolve(resBody);
    }
  }

  async createdContainerCostAll(containerCostRequest: ContainerCost[]) {
    const resBody: ResponseBody<any> = new ResponseBody();
    try {

      if (!Array.isArray(containerCostRequest) || containerCostRequest.length === 0) {
        resBody.status = Status.logic_error;
        resBody.body = ["Invalid request body"];
        return Promise.resolve(resBody);
      }

      const savedCosts = await this.save(containerCostRequest);

      const containerRepo = getCustomRepository(ContainerRepository);

      const latestCostsMap = new Map<number, ContainerCost>();

      for (const cost of savedCosts) {
        if (cost.ID) {
          latestCostsMap.set(cost.ID, cost);
        }
      }

      const updatePromises = Array.from(latestCostsMap.entries()).map(([containerID, latestCost]) => {
        return containerRepo.update(
          { ID: containerID as any },
          { cost: latestCost as any }
        );
      });

      await Promise.all(updatePromises);

      resBody.status = Status.success;
      resBody.body = savedCosts;
      return Promise.resolve(resBody);
    } catch (error: any) { // Use 'error: any' for type safety
      console.error("Error saving container costs:", error);
      resBody.status = Status.server_error;
      // Ensure you return a safe representation of the error, like the message
      resBody.body = [error.message || "An unknown server error occurred."];
      return Promise.resolve(resBody);
    }
  }

  async getCostByContainerID(id: number) {
    let resBody: ResponseBody<any> = new ResponseBody();

    try {
      const result = await this.createQueryBuilder("cost")
        .leftJoinAndSelect("cost.status", "status")
        .leftJoinAndSelect("cost.costServices", "costServices")
        .leftJoinAndSelect("costServices.costServiceItem", "costServiceItem")
        .where("cost.containerID = :containerID", { containerID: id })
        .andWhere("cost.isActive = 1")
        .getOne();

      resBody.body = [result];
      resBody.status = Status.success;

      return resBody;
    } catch (error) {
      console.log(error);
      resBody.status = Status.server_error;
      resBody.body = [error];
      return resBody;
    }
  }

  async getListContainerCost(filter: FilterReportModel) {
    let resBody: ResponseBody<any> = new ResponseBody();
    try {
      const result = await this.createQueryBuilder("cost")
        .innerJoinAndSelect("cost.user", "user")
        .leftJoinAndSelect("cost.paidBy", "paidBy")
        .leftJoinAndSelect("cost.status", "status")
        .leftJoinAndSelect("cost.container", "container")
        .leftJoinAndSelect("container.truck", "truck")
        .leftJoinAndSelect("cost.costServices", "costServices")
        .leftJoinAndSelect("costServices.costServiceItem", "costServiceItem")
        .orderBy("cost.modifyDate", "DESC")
        .skip(filter.pageIndex)
        .take(filter.pageSize)

        .where("cost.statusID = :statusID and cost.isActive = 1 and cost.userID = :userID and :isViewAll=false",
          { "statusID": filter.statusID, "userID": filter.userID, "isViewAll": filter.isViewAll })

        .orWhere("cost.statusID = :statusID and cost.isActive = 1 and :isViewAll=true",
          { "statusID": filter.statusID, "isViewAll": filter.isViewAll })

        .getMany();

      resBody.body = result;
      resBody.status = Status.success;
      return resBody;

    } catch (error) {
      console.log(error);
      resBody.status = Status.server_error;
      resBody.body = [error];
      return resBody;
    }
  }

  async getCountContainerCost(filter: FilterReportModel) {
    let resBody: ResponseBody<any> = new ResponseBody();
    try {
      const result = await this.createQueryBuilder("cost")
        .where("cost.statusID = :statusID and cost.isActive = 1 and cost.userID = :userID and :isViewAll=false",
          { "statusID": filter.statusID, "userID": filter.userID, "isViewAll": filter.isViewAll })

        .orWhere("cost.statusID = :statusID and cost.isActive = 1 and :isViewAll=true",
          { "statusID": filter.statusID, "isViewAll": filter.isViewAll })

        .getCount();

      resBody.body = [result];
      resBody.status = Status.success;
      return resBody;

    } catch (error) {
      console.log(error);
      resBody.status = Status.server_error;
      resBody.body = [error];
      return resBody;
    }
  }

  async getContainerCostBySearch(filter: FilterReportModel) {
    let resBody: ResponseBody<any> = new ResponseBody();
    try {
      const result = await this.createQueryBuilder("cost")
        .innerJoinAndSelect("cost.user", "user")
        .leftJoinAndSelect("cost.paidBy", "paidBy")
        .leftJoinAndSelect("cost.status", "status")
        .leftJoinAndSelect("cost.container", "container")
        .leftJoinAndSelect("container.truck", "truck")
        .leftJoinAndSelect("cost.costServices", "costServices")
        .leftJoinAndSelect("costServices.costServiceItem", "costServiceItem")
        .orderBy("cost.modifyDate", "DESC")
        .take(Number(process.env.container_limit_size))

        .where("cost.CKSNFile like :CKSNFile and container.isActive=1 and cost.userID = :userID and :isViewAll=false",
          { CKSNFile: `%${filter.criterial}%`, "userID": filter.userID, "isViewAll": filter.isViewAll })

        .orWhere("cost.CKSNFile like :CKSNFile and container.isActive=1 and :isViewAll=true",
          { CKSNFile: `%${filter.criterial}%`, "isViewAll": filter.isViewAll })

        .getMany();

      resBody.body = result;
      resBody.status = Status.success;
      return resBody;

    } catch (error) {
      console.log(error);
      resBody.status = Status.server_error;
      resBody.body = [error];
      return resBody;
    }
  }

  async removeContainerCostByID(ID: number) {
    let resBody: ResponseBody<any> = new ResponseBody();
    try {
      await this.update({ ID }, { isActive: 0 });

      resBody.body = [Status.success];
      resBody.status = Status.success;
      return Promise.resolve(resBody);

    } catch (error) {
      console.log(error);
      resBody.status = Status.server_error;
      resBody.body = [error];
      return Promise.resolve(resBody);
    }
  }

  async getContainerCostByFilter(filter: FilterReportModel) {
    let resBody: ResponseBody<any> = new ResponseBody();
    try {
      const result = await this.createQueryBuilder("cost")
        .innerJoinAndSelect("cost.user", "user")
        .leftJoinAndSelect("cost.paidBy", "paidBy")
        .leftJoinAndSelect("cost.status", "status")
        .leftJoinAndSelect("cost.container", "container")
        .leftJoinAndSelect("container.truck", "truck")
        .leftJoinAndSelect("cost.costServices", "costServices")
        .leftJoinAndSelect("costServices.costServiceItem", "costServiceItem")
        .orderBy("cost.modifyDate", "DESC")
        .skip(filter.pageIndex)
        .take(filter.pageSize)

        .where("cost.statusID = :statusID and cost.isActive = 1 and (date(cost.createdDate) >= :fromDate and date(cost.createdDate) <= :toDate) and cost.userID = :userID and :isViewAll=false",
          { "statusID": filter.statusID, "fromDate": filter.fromDate, "toDate": filter.toDate, "userID": filter.userID, "isViewAll": filter.isViewAll })

        .orWhere("0 = :statusID and cost.isActive = 1 and (date(cost.createdDate) >= :fromDate and date(cost.createdDate) <= :toDate) and cost.userID = :userID and :isViewAll=false",
          { "statusID": filter.statusID, "fromDate": filter.fromDate, "toDate": filter.toDate, "userID": filter.userID, "isViewAll": filter.isViewAll })

        .orWhere("cost.statusID = :statusID and cost.isActive = 1 and (date(cost.createdDate) >= :fromDate and date(cost.createdDate) <= :toDate) and :isViewAll=true",
          { "statusID": filter.statusID, "fromDate": filter.fromDate, "toDate": filter.toDate, "isViewAll": filter.isViewAll })

        .orWhere("0 = :statusID and cost.isActive = 1 and (date(cost.createdDate) >= :fromDate and date(cost.createdDate) <= :toDate) and :isViewAll=true",
          { "statusID": filter.statusID, "fromDate": filter.fromDate, "toDate": filter.toDate, "isViewAll": filter.isViewAll })

        .getMany();

      resBody.body = result;
      resBody.status = Status.success;
      return Promise.resolve(resBody);

    } catch (error) {
      console.log(error);
      resBody.status = Status.server_error;
      resBody.body = [error];
      return Promise.resolve(resBody);
    }
  }

  async getCountContainerCostFilter(filter: FilterReportModel) {
    let resBody: ResponseBody<any> = new ResponseBody();
    try {
      const result = await this.createQueryBuilder("cost")
        .where("cost.statusID = :statusID and cost.isActive = 1 and (date(cost.createdDate) >= :fromDate and date(cost.createdDate) <= :toDate) and cost.userID = :userID and :isViewAll=false",
          { "statusID": filter.statusID, "fromDate": filter.fromDate, "toDate": filter.toDate, "userID": filter.userID, "isViewAll": filter.isViewAll })

        .orWhere("0 = :statusID and cost.isActive = 1 and (date(cost.createdDate) >= :fromDate and date(cost.createdDate) <= :toDate) and cost.userID = :userID and :isViewAll=false",
          { "statusID": filter.statusID, "fromDate": filter.fromDate, "toDate": filter.toDate, "userID": filter.userID, "isViewAll": filter.isViewAll })

        .orWhere("cost.statusID = :statusID and cost.isActive = 1 and (date(cost.createdDate) >= :fromDate and date(cost.createdDate) <= :toDate) and :isViewAll=true",
          { "statusID": filter.statusID, "fromDate": filter.fromDate, "toDate": filter.toDate, "isViewAll": filter.isViewAll })

        .orWhere("0 = :statusID and cost.isActive = 1 and (date(cost.createdDate) >= :fromDate and date(cost.createdDate) <= :toDate) and :isViewAll=true",
          { "statusID": filter.statusID, "fromDate": filter.fromDate, "toDate": filter.toDate, "isViewAll": filter.isViewAll })

        .getCount();

      resBody.body = [result];
      resBody.status = Status.success;
      return resBody;

    } catch (error) {
      console.log(error);
      resBody.status = Status.server_error;
      resBody.body = [error];
      return resBody;
    }
  }

}
