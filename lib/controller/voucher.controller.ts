import { Request, Response } from "express";
import { getCustomRepository } from 'typeorm';
import { baseController } from './base.controller';
import { VoucherRepository } from "../orm/repository/voucher.repository";

export class VoucherController extends baseController {

  constructor() {
    super()
    this.controllerName = "/voucher/"
  }

  public saveVoucherRequest(app): void {
    app.post(this.controllerName + "saveVoucherRequest",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
      },
      (req: Request, res: Response) => {
        getCustomRepository(VoucherRepository).saveVoucherRequest(req.body).then(
          qb => { res.send(qb) }
        )
      })
  }

  public getPaymentVoucherByID(app): void {
    app.get(this.controllerName + "getPaymentVoucherByID/:id",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
      },
      (req: Request, res: Response) => {
        getCustomRepository(VoucherRepository).getPaymentVoucherByID(Number(req.params.id)).then(
          qb => { res.send(qb) }
        )
      })
  }

  getPaymentVoucherList(app): void {
    app.post(
      this.controllerName + "getPaymentVoucherList",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      async (req: Request, res: Response) => {
        const result =
          await getCustomRepository(VoucherRepository).getPaymentVoucherList(req.body);
        res.send({
          status: result.status,
          data: result.body[0]?.data ?? [],
          total: result.body[0]?.total ?? 0,
        });
      }
    );
  }

  getPaymentVoucherListByFilter(app): void {
    app.post(
      this.controllerName + "getPaymentVoucherListByFilter",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      async (req: Request, res: Response) => {
        const result = await getCustomRepository(VoucherRepository).getPaymentVoucherListByFilter(req.body);
        res.send({
          status: result.status,
          data: result.body[0]?.data ?? [],
          total: result.body[0]?.total ?? 0,
        });
      }
    );
  }

  deleteVoucherByID(app): void {
    app.delete(
      this.controllerName + "deleteVoucherByID/:id",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      async (req: Request, res: Response) => {
        const result = await getCustomRepository(VoucherRepository).deleteVoucherByID(parseInt(req.params.id));
        res.send(result);
      }
    );
  }


  getPaymentVoucherBySearch(app): void {
    app.post(
      this.controllerName + "getPaymentVoucherBySearch",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      async (req: Request, res: Response) => {
        const result = await getCustomRepository(VoucherRepository).getPaymentVoucherBySearch(req.body);
        res.send({
          status: result.status,
          data: result.body[0]?.data ?? [],
          total: result.body[0]?.total ?? 0,
        });
      }
    );
  }

  getVoucherEnterBatchReport(app): void {
    app.post(
      this.controllerName + "getVoucherEnterBatchReport",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      async (req: Request, res: Response) => {
        const result = await getCustomRepository(VoucherRepository).getVoucherEnterBatchReport(req.body);
        res.send(result);
      }
    );
  }

  getVoucherExpenseBatchReport(app): void {
    app.post(
      this.controllerName + "getVoucherExpenseBatchReport",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      async (req: Request, res: Response) => {
        const result = await getCustomRepository(VoucherRepository).getVoucherExpenseBatchReport(req.body);
        res.send(result);
      }
    );
  }

  getVoucherSummaryReport(app): void {
    app.post(
      this.controllerName + "getVoucherSummaryReport",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      async (req: Request, res: Response) => {
        const result = await getCustomRepository(VoucherRepository).getVoucherSummaryReport(req.body);
        res.send(result);
      }
    );
  }

  updateVoucherServiceOrder(app): void {
    app.put(
      this.controllerName + "updateVoucherServiceOrder",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      async (req: Request, res: Response) => {
        const result = await getCustomRepository(VoucherRepository).updateVoucherServiceOrder(req.body);
        res.send(result);
      }
    );
  }

  updateVoucherStatus(app): void {
    app.put(
      this.controllerName + "updateVoucherStatus",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      async (req: Request, res: Response) => {
        const result = await getCustomRepository(VoucherRepository).updateVoucherStatus(req.body);
        res.send(result);
      }
    );
  }

}