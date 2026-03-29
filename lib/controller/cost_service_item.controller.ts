import { getCustomRepository } from "typeorm";
import { baseController } from "./base.controller";
import { CostServiceItemRepository } from "../orm/repository/cost_service_item.repository";

export class CostServiceItemController extends baseController {
  constructor() {
    super();
    this.controllerName = "/CostServiceItem/";
  }

  public createdCostServiceItem(app): void {
    app.post(
      this.controllerName + "createdCostServiceItem",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req, res) => {
        let costServiceItemRequest = req.body;
        getCustomRepository(CostServiceItemRepository)
          .createdCostServiceItem(costServiceItemRequest)
          .then((qb) => {
            res.send(qb);
          });
      }
    );
  }

  public getListOfCostServiceItem(app): void {
    app.post(
      this.controllerName + "getListOfCostServiceItem",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req, res) => {
        getCustomRepository(CostServiceItemRepository)
          .getListOfCostServiceItem()
          .then((qb) => {
            res.send(qb);
          })
          .catch((error) => {
            res.status(500).send({ error: error.message });
          });
      }
    );
  }


  public deleteCostServiceItemByID(app): void {
    app.post(
      this.controllerName + "deleteCostServiceItemByID",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req, res) => {
        let ID = req.body.ID;
        getCustomRepository(CostServiceItemRepository)
          .deleteCostServiceItemByID(ID)
          .then((qb) => {
            res.send(qb);
          });
      }
    );
  }

  public getCostServiceItemByID(app): void {
    app.get(
      this.controllerName + "getCostServiceItemByID/:id",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req, res) => {
        let ID = Number(req.params.id);

        getCustomRepository(CostServiceItemRepository)
          .getCostServiceItemByID(ID)
          .then((qb) => {
            res.send(qb);
          })
          .catch((err) => {
            res.status(500).send({ status: "error", message: err.message });
          });
      }
    );
  }

  public filterCostServiceItemByDate(app): void {
    app.post(
      this.controllerName + "filterCostServiceItemByDate",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req, res) => {
        getCustomRepository(CostServiceItemRepository)
          .filterCostServiceItemByDate(req.body)
          .then((qb) => {
            res.send(qb);
          })
          .catch((err) => {
            res.status(500).send({ status: "error", message: err.message });
          });
      }
    );

  }


}