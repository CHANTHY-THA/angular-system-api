import { Request, Response } from "express";
import { baseController } from "./base.controller";
import { getCustomRepository } from "typeorm";
import { BookingRepository } from "../orm/repository/booking.repository";

export class BookingController extends baseController {
  constructor() {
    super();
    this.controllerName = "/Booking/";
  }

  /**
   * @method saveBooking
   * @param app
   */
  public saveBooking(app): void {
    app.post(
      this.controllerName + "saveBooking",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req: Request, res: Response) => {
        let booking = req.body;
        getCustomRepository(BookingRepository)
          .saveBooking(booking)
          .then((qb) => {
            res.send(qb);
          });
      }
    );
  }

  /**
   * @method updateBookingStatus
   * @param app
   */
  public updateBookingStatus(app): void {
    app.post(
      this.controllerName + "updateBookingStatus",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req: Request, res: Response) => {
        let bookingID = req.body.bookingID;
        let statusID = req.body.statusID;
        getCustomRepository(BookingRepository)
          .updateBookingStatus(bookingID, statusID)
          .then((qb) => {
            res.send(qb);
          });
      }
    );
  }

  /**
   * @method getListBookings
   * @param app
   */
  public getListBookings(app): void {
    app.post(
      this.controllerName + "getListBookings",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req: Request, res: Response) => {
        getCustomRepository(BookingRepository).getListBookings(req.body)
          .then((qb) => {
            res.send(qb);
          });
      }
    );
  }

  /**
   * @method getBookingListDetail
   * @param app
   */
  public getBookingListDetail(app): void {
    app.post(
      this.controllerName + "getBookingListDetail",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req: Request, res: Response) => {
        getCustomRepository(BookingRepository)
          .getBookingListDetail(req.body)
          .then((qb) => {
            res.send(qb);
          });
      }
    );
  }

  /**
   * @method getNotBillingListDetail
   * @param app
   */
  public getNotBillingListDetail(app): void {
    app.post(
      this.controllerName + "getNotBillingListDetail",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req: Request, res: Response) => {
        let bookingStatusID = req.body.bookingStatusID;
        let pageIndex = req.body.pageIndex;
        let pageSize = req.body.pageSize;
        let userID = req.body.userID;
        let departmentID = req.body.departmentID;
        let isDepartment = req.body.isDepartment;
        let isViewAll = req.body.isViewAll;
        let fromDate = req.body.fromDate;
        let toDate = req.body.toDate;
        getCustomRepository(BookingRepository)
          .getNotBillingListDetail(
            bookingStatusID,
            pageIndex,
            pageSize,
            userID,
            departmentID,
            isDepartment,
            isViewAll,
            fromDate,
            toDate
          )
          .then((qb) => {
            res.send(qb);
          });
      }
    );
  }

  /**
   * @method getCountNotBillingDetail
   * @param app
   */
  public getCountNotBillingDetail(app): void {
    app.post(
      this.controllerName + "getCountNotBillingDetail",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req: Request, res: Response) => {
        let bookingStatusID = req.body.bookingStatusID;
        let userID = req.body.userID;
        let departmentID = req.body.departmentID;
        let isDepartment = req.body.isDepartment;
        let isViewAll = req.body.isViewAll;
        let fromDate = req.body.fromDate;
        let toDate = req.body.toDate;
        getCustomRepository(BookingRepository)
          .getCountNotBillingDetail(
            bookingStatusID,
            userID,
            departmentID,
            isDepartment,
            isViewAll,
            fromDate,
            toDate
          )
          .then((qb) => {
            res.send(qb);
          });
      }
    );
  }

  getBookingByCKSNNo(app): void {
    app.post(
      this.controllerName + "getBookingByCKSNNo",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req: Request, res: Response) => {
        getCustomRepository(BookingRepository).getBookingByCKSNNo(req.body)
          .then((qb) => {
            res.send(qb);
          });
      }
    );
  }

  getBookingByCKSNNoExpense(app): void {
    app.post(
      this.controllerName + "getBookingByCKSNNoExpense",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req: Request, res: Response) => {
        let CKSNFile = req.body.CKSNFile;
        let operationID = req.body.operationID;
        let isViewAll = req.body.isViewAll;
        getCustomRepository(BookingRepository)
          .getBookingByCKSNNoExpense(CKSNFile, operationID, isViewAll)
          .then((qb) => {
            res.send(qb);
          });
      }
    );
  }

  getBookingCKSNNo(app): void {
    app.post(
      this.controllerName + "getBookingCKSNNo",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req: Request, res: Response) => {
        let bookingStatusID = req.body.bookingStatusID;
        getCustomRepository(BookingRepository)
          .getBookingCKSNNo(bookingStatusID)
          .then((qb) => {
            res.send(qb);
          });
      }
    );
  }

  getBookingExpenseCKSNNo(app): void {
    app.post(
      this.controllerName + "getBookingExpenseCKSNNo",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req: Request, res: Response) => {
        let fromDate = req.body.fromDate;
        let toDate = req.body.toDate;
        getCustomRepository(BookingRepository)
          .getBookingExpenseCKSNNo(fromDate, toDate)
          .then((qb) => {
            res.send(qb);
          });
      }
    );
  }

  getNewBooking(app): void {
    app.post(
      this.controllerName + "getNewBooking",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req: Request, res: Response) => {
        let fromDate = req.body.fromDate;
        let toDate = req.body.toDate;
        let operationID = req.body.operationID;
        let isViewAll = req.body.isViewAll;
        let isDepartment = req.body.isDepartment;
        let departmentID = req.body.departmentID;
        getCustomRepository(BookingRepository)
          .getNewBooking(
            fromDate,
            toDate,
            operationID,
            departmentID,
            isDepartment,
            isViewAll
          )
          .then((qb) => {
            res.send(qb);
          });
      }
    );
  }

  getBookingByFileBilling(app): void {
    app.post(
      this.controllerName + "getBookingByFileBilling",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req: Request, res: Response) => {
        let CKSNFile = req.body.CKSNFile;
        let operationID = req.body.operationID;
        let isViewAll = req.body.isViewAll;
        let isDepartment = req.body.isDepartment;
        let departmentID = req.body.departmentID;
        getCustomRepository(BookingRepository)
          .getBookingByFileBilling(
            CKSNFile,
            operationID,
            departmentID,
            isDepartment,
            isViewAll
          )
          .then((qb) => {
            res.send(qb);
          });
      }
    );
  }

  /**
   * @method getCountBookings
   * @param app
   */
  public getCountBookings(app): void {
    app.post(
      this.controllerName + "getCountBookings",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req: Request, res: Response) => {
        getCustomRepository(BookingRepository).getCountBookings(req.body)
          .then((qb) => {
            res.send(qb);
          });
      }
    );
  }

  /**
   * @method getCountBookingDetail
   * @param app
   */
  public getCountBookingDetail(app): void {
    app.post(
      this.controllerName + "getCountBookingDetail",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req: Request, res: Response) => {
        getCustomRepository(BookingRepository).getCountBookingDetail(req.body)
          .then((qb) => {
            res.send(qb);
          });
      }
    );
  }

  //    /**
  //     * @method getGenerateCKSNCode
  //     * @param app
  //     */
  //    public getGenerateCKSNCode(app):void{
  //     app
  //     .post(this.controllerName+"getGenerateCKSNCode",
  //         (req: Request, res: Response) => {

  //         let   ext = req.body.ext

  //         getCustomRepository(BookingRepository).getGenerateCKSNCode(ext).then(
  //             qb =>{res.send(qb)}
  //         )
  //      })
  //    }

  /**
   * @method remove booking
   */
  removeBooking(app): void {
    app.post(
      this.controllerName + "removeBooking",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req: Request, res: Response) => {
        let bookingID = req.body.bookingID;
        let userID = req.body.userID;
        getCustomRepository(BookingRepository)
          .removeBooking(bookingID)
          .then((qb) => {
            res.send(qb);
          });
      }
    );
  }

  /**
   * @method getBookingsByID
   * @param app
   */
  public getBookingByID(app): void {
    app.post(
      this.controllerName + "getBookingByID",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req: Request, res: Response) => {
        let bookingID = req.body.bookingID;
        getCustomRepository(BookingRepository)
          .getBookingByID(bookingID)
          .then((qb) => {
            res.send(qb);
          });
      }
    );
  }

  getBookingContainerByID(app): void {
    app.post(this.controllerName + "getBookingContainerByID",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req: Request, res: Response) => {
        let bookingID = req.body.bookingID;
        getCustomRepository(BookingRepository).getBookingContainerByID(bookingID).then((qb) => {
          res.send(qb);
        });
      }
    );
  }

  /**
   * @method getBookingUserByID
   * @param app
   */
  public getBookingUserByID(app): void {
    app.post(
      this.controllerName + "getBookingUserByID",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req: Request, res: Response) => {
        let bookingID = req.body.bookingID;
        getCustomRepository(BookingRepository)
          .getBookingUserByID(bookingID)
          .then((qb) => {
            res.send(qb);
          });
      }
    );
  }

  /**
   * @method updateBookingOperation
   * @param app
   */
  public updateBookingOperation(app): void {
    app.post(
      this.controllerName + "updateBookingOperation",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req: Request, res: Response) => {
        let bookingID = req.body.bookingID;
        let operationID = req.body.operationID;
        getCustomRepository(BookingRepository)
          .updateBookingOperation(bookingID, operationID)
          .then((qb) => {
            res.send(qb);
          });
      }
    );
  }

  /**
   * @method getBookingsReport
   * @param app
   */
  public getBookingsReport(app): void {
    app.post(
      this.controllerName + "getBookingsReport",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req: Request, res: Response) => {
        let filterModel = req.body as FilterReportModel;
        getCustomRepository(BookingRepository)
          .getBookingsReport(filterModel)
          .then((qb) => {
            res.send(qb);
          });
      }
    );
  }

  /**
   * @method getNewbookingReport
   * @param app
   */
  public getNewbookingReport(app): void {
    app.post(
      this.controllerName + "getNewbookingReport",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req: Request, res: Response) => {
        let filterModel = req.body as FilterReportModel;
        getCustomRepository(BookingRepository)
          .getNewbookingReport(filterModel)
          .then((qb) => {
            res.send(qb);
          });
      }
    );
  }
  /**
   * @method getBookingsDetailReport
   * @param app
   */
  public getBookingsDetailReport(app): void {
    app.post(
      this.controllerName + "getBookingsDetailReport",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req: Request, res: Response) => {
        let filterModel = req.body as FilterReportModel;
        getCustomRepository(BookingRepository)
          .getBookingsDetailReport(filterModel)
          .then((qb) => {
            res.send(qb);
          });
      }
    );
  }

  /**
   * @method getNotBillingReport
   * @param app
   */
  public getNotBillingReport(app): void {
    app.post(
      this.controllerName + "getNotBillingReport",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req: Request, res: Response) => {
        let filterModel = req.body as FilterReportModel;
        getCustomRepository(BookingRepository)
          .getNotBillingReport(filterModel)
          .then((qb) => {
            res.send(qb);
          });
      }
    );
  }

  /**
   * @method getBookingStatusFilter
   * @param app
   */
  public getBookingStatusFilter(app): void {
    app.post(
      this.controllerName + "getBookingStatusFilter",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req: Request, res: Response) => {
        let bookingStatusID = req.body.bookingStatusID;
        let operationID = req.body.userID;
        let fromDate = req.body.fromDate;
        let toDate = req.body.toDate;
        let departmentID = req.body.departmentID;
        let isDepartment = req.body.isDepartment;
        let isViewAll = req.body.isViewAll;
        getCustomRepository(BookingRepository)
          .getBookingStatusFilter(
            operationID,
            bookingStatusID,
            fromDate,
            toDate,
            departmentID,
            isDepartment,
            isViewAll
          )
          .then((qb) => {
            res.send(qb);
          });
      }
    );
  }

  getBookingByFileDutyTax(app): void {
    app.post(this.controllerName + "getBookingByFileDutyTax",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req: Request, res: Response) => {
        getCustomRepository(BookingRepository)
          .getBookingByFileDutyTax(req.body)
          .then((qb) => {
            res.send(qb);
          });
      }
    );
  }

  getBookingByFileVoucher(app): void {
    app.post(this.controllerName + "getBookingByFileVoucher",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req: Request, res: Response) => {
        getCustomRepository(BookingRepository).getBookingByFileVoucher(req.body)
          .then((qb) => {
            res.send(qb);
          });
      }
    );
  }

  // get booking file for partner portal api
  public getBookingByCKSNFile(app): void {
    app.post(this.controllerName + "api/getBookingByCKSNFile",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req: Request, res: Response) => {
        getCustomRepository(BookingRepository)
          .getBookingByCKSNFile(req.body)
          .then((qb) => {
            res.send(qb);
          });
      }
    );
  }

  public getBookingPartnerByID(app): void {
    app.post(
      this.controllerName + "api/getBookingPartnerByID",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req: Request, res: Response) => {
        getCustomRepository(BookingRepository)
          .getBookingPartnerByID(req.body.ID)
          .then((qb) => {
            res.send(qb);
          });
      }
    );
  }

  public getBookingCustomerPartnerByID(app): void {
    app.get(this.controllerName + "api/getBookingCustomerPartnerByID/:id",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      (req: Request, res: Response) => {
        const id = parseInt(req.params.id);
        getCustomRepository(BookingRepository).getBookingCustomerPartnerByID(id)
          .then((qb) => {
            res.send(qb);
          });
      }
    );
  }

  public getPartnerReportBookingByID(app): void {
    app.post(
      this.controllerName + "api/getPartnerReportBookingByID",
      // (req, res, next) => {
      //   this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      // },
      (req: Request, res: Response) => {
        getCustomRepository(BookingRepository).getPartnerReportBookingByID(req.body.ID)
          .then((qb) => {
            res.send(qb);
          });
      }
    );
  }

}
