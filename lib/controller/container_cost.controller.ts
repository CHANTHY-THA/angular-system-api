import { getCustomRepository } from "typeorm";
import { baseController } from "./base.controller";
import { ContainerCostRepository } from "../orm/repository/container_cost.repository";

export class ContainerCostController extends baseController {
  constructor() {
    super();
    this.controllerName = "/ContainerCost/";
  }

  public saveContainerCost(app): void {
    app.post(this.controllerName + "saveContainerCost",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req, res) => {
        let containerCostRequest = req.body;
        getCustomRepository(ContainerCostRepository)
          .saveContainerCost(containerCostRequest)
          .then((qb) => {
            res.send(qb);
          });
      }
    );
  }

  public getContainerCostByID(app): void {
    app.get(this.controllerName + "getContainerCostByID/:ID",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req, res) => {
        let ID = parseInt(req.params.ID);
        getCustomRepository(ContainerCostRepository).getContainerCostByID(ID)
          .then((qb) => {
            res.send(qb);
          });
      }
    );
  }

  public getListOfContainerCost(app): void {
    app.get(
      this.controllerName + "getListOfContainerCost",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req, res) => {
        // Get query parameters
        const page = parseInt(req.query.page as string) || 1;
        const limit = parseInt(req.query.limit as string) || 10;
        const containerID = req.query.containerID
          ? parseInt(req.query.containerID as string)
          : undefined;

        getCustomRepository(ContainerCostRepository)
          .getListOfContainerCost(page, limit, containerID)
          .then((qb) => {
            res.send(qb);
          })
          .catch((error) => {
            res.status(500).send({ error: error.message });
          });
      }
    );
  }

  public createdContainerCostAll(app): void {
    app.post(
      this.controllerName + "createdContainerCostAll",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req, res) => {
        let containerCostRequest = req.body;
        getCustomRepository(ContainerCostRepository)
          .createdContainerCostAll(containerCostRequest)
          .then((qb) => {
            res.send(qb);
          });
      }
    );
  }

  public getCostByContainerID(app): void {
    app.get(
      this.controllerName + "getCostByContainerID/:id",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req, res) => {
        const id = parseInt(req.params.id);
        getCustomRepository(ContainerCostRepository)
          .getCostByContainerID(id)
          .then((qb) => {
            res.send(qb);
          })
          .catch((error) => {
            res.status(500).send({ error: error.message });
          });
      }
    );
  }

  public getListContainerCost(app): void {
    app.post(this.controllerName + "getListContainerCost",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req, res) => {
        getCustomRepository(ContainerCostRepository)
          .getListContainerCost(req.body)
          .then((qb) => {
            res.send(qb);
          })
          .catch((error) => {
            res.status(500).send({ error: error.message });
          });
      }
    );
  }

  public getCountContainerCost(app): void {
    app.post(this.controllerName + "getCountContainerCost",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req, res) => {
        getCustomRepository(ContainerCostRepository)
          .getCountContainerCost(req.body)
          .then((qb) => {
            res.send(qb);
          })
          .catch((error) => {
            res.status(500).send({ error: error.message });
          });
      }
    );
  }

  public getCountContainerCostFilter(app): void {
    app.post(this.controllerName + "getCountContainerCostFilter",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req, res) => {
        getCustomRepository(ContainerCostRepository).getCountContainerCostFilter(req.body).then((qb) => {
          res.send(qb);
        })
          .catch((error) => {
            res.status(500).send({ error: error.message });
          });
      }
    );
  }

  public getContainerCostBySearch(app): void {
    app.post(this.controllerName + "getContainerCostBySearch",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req, res) => {
        getCustomRepository(ContainerCostRepository)
          .getContainerCostBySearch(req.body)
          .then((qb) => {
            res.send(qb);
          })
          .catch((error) => {
            res.status(500).send({ error: error.message });
          });
      }
    );
  }

  public onUpdateContainerCostStatus(app): void {
    app.put(this.controllerName + "onUpdateContainerCostStatus",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req, res) => {
        getCustomRepository(ContainerCostRepository)
          .onUpdateContainerCostStatus(req.body)
          .then((qb) => {
            res.send(qb);
          })
          .catch((error) => {
            res.status(500).send({ error: error.message });
          });
      }
    );
  }

  public removeContainerCostByID(app): void {
    app.delete(this.controllerName + "removeContainerCostByID/:id",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req, res) => {
        getCustomRepository(ContainerCostRepository).removeContainerCostByID(parseInt(req.params.id)).then((qb) => {
          res.send(qb);
        });
      }
    );
  }

  public getContainerCostByFilter(app): void {
    app.post(this.controllerName + "getContainerCostByFilter",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req, res) => {
        getCustomRepository(ContainerCostRepository).getContainerCostByFilter(req.body).then((qb) => {
          res.send(qb);
        });
      }
    );
  }
}
