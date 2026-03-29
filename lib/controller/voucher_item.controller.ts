import { Request, Response } from "express";
import { getCustomRepository } from 'typeorm';
import { AuthenticationHandler } from "../authorization/AuthenticationHandler";
import { VoucherItemRepository } from '../orm/repository/voucher-item.repository';
import { ResponseBody } from "../orm/repository/responseBody";
import { baseController, Status } from './base.controller';
require('dotenv').config();
const axios = require('axios');

export class VoucherItemController extends baseController {

  constructor() {
    super()
    this.controllerName = "/voucherItem/"
  }


  public createServiceItem(app): void {
    app
      .post(this.controllerName + "createServiceItem",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let serviceItem = req.body
          getCustomRepository(VoucherItemRepository).createServiceItem(serviceItem).then(
            qb => { res.send(qb) }
          )
        })
  }

  public getServiceItemByID(app): void {
    app
      .get(this.controllerName + "getServiceItemByID/:ID",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          const ID = Number(req.params.ID);
          getCustomRepository(VoucherItemRepository).getServiceItemByID(ID).then(
            qb => { res.send(qb) }
          )
        })
  }

  public getServiceItemList(app): void {
    app.get(
      this.controllerName + "getServiceItemList",

      (req, res, next) => {
        this.mddileWare.authori_attr(
          req, res, next, [this.roles_all]
        );
      },

      async (req: Request, res: Response) => {
        const result =
          await getCustomRepository(VoucherItemRepository)
            .getServiceItemList();
        res.send(result);
      }
    );
  }


  public deleteServiceItemByID(app): void {
    app.post(
      this.controllerName + "deleteServiceItemByID",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      async (req: Request, res: Response) => {
        const { ID } = req.body;
        const result = await getCustomRepository(VoucherItemRepository)
          .deleteServiceItemByID(Number(ID));

        res.send(result);
      }
    );
  }


  public searchServiceItemByName(app): void {
    app.post(
      this.controllerName + "searchServiceItemByName",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      async (req: Request, res: Response) => {
        const searchData = req.body;
        const result = await getCustomRepository(VoucherItemRepository)
          .searchServiceItemByName(searchData);

        res.send(result);
      }
    );
  }

  public updateServiceItem(app): void {
    app
      .put(this.controllerName + "updateServiceItem/:id",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all])
        },
        (req: Request, res: Response) => {
          const id = parseInt(req.params.id);
          let serviceItem = req.body;

          getCustomRepository(VoucherItemRepository).updateServiceItem(id, serviceItem).then(
            qb => { res.send(qb) }
          )
        })
  }

}