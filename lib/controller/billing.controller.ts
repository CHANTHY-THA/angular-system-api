import { Request, Response } from "express";
import { baseController } from './base.controller';
import { getCustomRepository } from 'typeorm';
import { BillingRateRepository } from "../orm/repository/billing_rate.repository";
import { BillingRequestRepository } from "../orm/repository/billing.repository";


export class BillingRequestController extends baseController {

  constructor() {
    super()
    this.controllerName = "/billing/"
  }

  /**
  * @method saveBillingRequest
  * @param app 
  */
  public saveBillingRequest(app): void {
    app
      .post(this.controllerName + "saveBillingRequest",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let billing = req.body
          getCustomRepository(BillingRequestRepository).saveBillingRequest(billing).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method getBillingRequestList
  * @param app 
  */
  public getBillingRequestList(app): void {
    app
      .post(this.controllerName + "getBillingRequestList",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let pageIndex = req.body.pageIndex
          let pageSize = req.body.pageSize
          let billingStatusID = req.body.billingStatusID
          let fromDate = req.body.fromDate
          let toDate = req.body.toDate
          let userID = req.body.userID
          let groupID = req.body.groupID
          let departmentID = req.body.departmentID
          let isDepartment = req.body.isDepartment
          let isViewAll = req.body.isViewAll
          getCustomRepository(BillingRequestRepository).getBillingRequestList(pageIndex, pageSize, billingStatusID, fromDate, toDate, userID, groupID, departmentID, isDepartment, isViewAll)
            .then(
              qb => { res.send(qb) }
            )
        })
  }


  /**
  * @method getBillingRequestByID
  * @param app 
  */
  public getBillingRequestByID(app): void {
    app.post(this.controllerName + "getBillingRequestByID",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
      },
      (req: Request, res: Response) => {
        let billingID = req.body.billingID
        getCustomRepository(BillingRequestRepository).getBillingRequestByID(billingID).then(
          qb => { res.send(qb) }
        )
      })
  }

  public getBillingRequestByIDs(app): void {
    app.post(this.controllerName + "getBillingRequestByIDs",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all])
      },
      (req: Request, res: Response) => {
        const ids: number[] = req.body.ids;
        getCustomRepository(BillingRequestRepository).getBillingRequestByIDs(ids).then(
          qb => { res.send(qb) }
        )
      })
  }

  public getBillingRequestByBookingID(app): void {
    app.get(this.controllerName + "getBillingRequestByBookingID/:id",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all])
      },
      (req: Request, res: Response) => {
        getCustomRepository(BillingRequestRepository).getBillingRequestByBookingID(parseInt(req.params.id)).then(
          qb => { res.send(qb) }
        )
      })
  }

  /**
  * @method getBillingRequestByFilter
  * @param app 
  */
  public getBillingRequestByFilter(app): void {
    app
      .post(this.controllerName + "getBillingRequestByFilter",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let pageIndex = req.body.pageIndex
          let pageSize = req.body.pageSize
          let billingStatusID = req.body.billingStatusID
          let fromDate = req.body.fromDate
          let toDate = req.body.toDate
          let userID = req.body.userID
          let customerID = req.body.customerID
          let groupID = req.body.groupID
          let departmentID = req.body.departmentID
          let isDepartment = req.body.isDepartment
          let isViewAll = req.body.isViewAll
          let selectionDate = req.body.selectionDate
          getCustomRepository(BillingRequestRepository).getBillingRequestByFilter(pageIndex, pageSize, billingStatusID, fromDate, toDate, userID, groupID, departmentID, isDepartment, isViewAll, selectionDate, customerID).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method getBillingRequestByFile
  * @param app 
  */
  public getBillingRequestByFile(app): void {
    app
      .post(this.controllerName + "getBillingRequestByFile",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let invoiceNumber = req.body.invoiceNumber
          let operationID = req.body.userID
          let groupID = req.body.groupID
          let departmentID = req.body.departmentID
          let isDepartment = req.body.isDepartment
          let isViewAll = req.body.isViewAll
          getCustomRepository(BillingRequestRepository).getBillingRequestByFile(invoiceNumber, operationID, groupID, departmentID, isDepartment, isViewAll).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method getBillingInvoice
  * @param app 
  */
  public getBillingInvoice(app): void {
    app
      .post(this.controllerName + "getBillingInvoice",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let billing = req.body
          getCustomRepository(BillingRequestRepository).getBillingInvoice(billing).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method removeBilling
  * @param app 
  */
  public removeBilling(app): void {
    app
      .post(this.controllerName + "removeBilling",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let billingID = req.body.billingID
          let modify_date = req.body.modify_date
          let lastmodify_by = req.body.lastmodify_by
          getCustomRepository(BillingRequestRepository).removeBilling(billingID, modify_date, lastmodify_by).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method transferInvoiceNo
  * @param app 
  */
  public transferInvoiceNo(app): void {
    app
      .post(this.controllerName + "transferInvoiceNo",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let billingID = req.body.billingID
          let billingStatusID = req.body.billingStatusID
          let operationID = req.body.operationID
          let bookingID = req.body.bookingID
          let CKSNFile = req.body.CKSNFile
          let modify_date = req.body.modify_date
          let lastmodify_by = req.body.lastmodify_by
          getCustomRepository(BillingRequestRepository).transferInvoiceNo(billingID, billingStatusID, operationID, bookingID, CKSNFile, modify_date, lastmodify_by).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method getBillingARControlReport
  * @param app 
  */
  public getBillingARControlReport(app): void {
    app
      .post(this.controllerName + "getBillingARControlReport",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let filterModel = req.body as FilterReportModel
          getCustomRepository(BillingRequestRepository).getBillingARControlReport(filterModel).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method getBillingInvoicePostingReport
  * @param app 
  */
  public getBillingInvoicePostingReport(app): void {
    app
      .post(this.controllerName + "getBillingInvoicePostingReport",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let filterModel = req.body as FilterReportModel
          getCustomRepository(BillingRequestRepository).getBillingInvoicePostingReport(filterModel).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method getBillingInvoiceStatusReport
  * @param app 
  */
  public getBillingInvoiceStatusReport(app): void {
    app
      .post(this.controllerName + "getBillingInvoiceStatusReport",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let filterModel = req.body as FilterReportModel
          getCustomRepository(BillingRequestRepository).getBillingInvoiceStatusReport(filterModel).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method getBillingReport
  * @param app 
  */
  public getBillingReport(app): void {
    app
      .post(this.controllerName + "getBillingReport",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let filterModel = req.body as FilterReportModel
          getCustomRepository(BillingRequestRepository).getBillingReport(filterModel).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method onUpdateJobNumber
  * @param app 
  */
  public onUpdateJobNumber(app): void {
    app
      .post(this.controllerName + "onUpdateJobNumber",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let billingID = req.body.ID
          let jobNumber = req.body.jobNumber
          getCustomRepository(BillingRequestRepository).onUpdateJobNumber(billingID, jobNumber).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method getBillingDetailReport
  * @param app 
  */
  public getBillingDetailReport(app): void {
    app
      .post(this.controllerName + "getBillingDetailReport",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let filterModel = req.body as FilterReportModel
          getCustomRepository(BillingRequestRepository).getBillingDetailReport(filterModel).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method getBillingSOAReport
  * @param app
  */
  public getBillingSOAReport(app): void {
    app
      .post(this.controllerName + "getBillingSOAReport",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let filterModel = req.body as FilterReportModel
          getCustomRepository(BillingRequestRepository).getBillingSOAReport(filterModel).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method updateBillingStatusByID
  * @param app
  */
  public updateBillingStatusByID(app): void {
    app
      .post(this.controllerName + "updateBillingStatusByID",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(BillingRequestRepository).updateBillingStatusByID(req.body).then(
            qb => { res.send(qb) }
          )
        })
  }

  public updateBillingStatus(app): void {
    app.post(this.controllerName + "updateBillingStatus",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all])
      },
      (req: Request, res: Response) => {
        getCustomRepository(BillingRequestRepository).updateBillingStatus(req.body).then(
          qb => { res.send(qb) }
        )
      })
  }

  getBillingPreviousMonthInvoice(app): void {
    app
      .post(this.controllerName + "getBillingPreviousMonthInvoice",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(BillingRequestRepository).getBillingPreviousMonthInvoice(req.body).then(
            qb => { res.send(qb) }
          )
        })
  }

  saveDataImportBillingRequest(app): void {
    app.post(this.controllerName + "saveDataImportBillingRequest",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all])
      },
      (req: Request, res: Response) => {
        getCustomRepository(BillingRequestRepository).saveDataImportBillingRequest(req.body).then(
          qb => { res.send(qb) }
        )
      })
  }

  onUpdateRejectBilling(app): void {
    app.put(this.controllerName + "onUpdateRejectBilling",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all])
      },
      (req: Request, res: Response) => {
        getCustomRepository(BillingRequestRepository).onUpdateRejectBilling(req.body).then(
          qb => { res.send(qb) }
        )
      })
  }

  getRequestRejectBillingList(app): void {
    app.post(this.controllerName + "getRequestRejectBillingList",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all])
      },
      (req: Request, res: Response) => {
        getCustomRepository(BillingRequestRepository).getRequestRejectBillingList(req.body).then(
          qb => { res.send(qb) }
        )
      })
  }

  getCountRequestRejectBilling(app): void {
    app.post(this.controllerName + "getCountRequestRejectBilling",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all])
      },
      (req: Request, res: Response) => {
        getCustomRepository(BillingRequestRepository).getCountRequestRejectBilling(req.body).then(
          qb => { res.send(qb) }
        )
      })
  }


}