import { Request, Response } from "express";
import { baseController, Status } from './base.controller';
import { BookingRepository } from "../orm/repository/booking.repository";
import { getCustomRepository } from 'typeorm';
import { UserRepository } from "../orm/repository/user.repository";

require('dotenv').config();
const axios = require('axios');

export class PartnerPortalController extends baseController {

  constructor() {
    super()
    this.controllerName = "/partnerPortal/"
  }

  getPartnerPortalListInBooking(app): void {
    app.post(`${this.controllerName}getPartnerPortalListInBooking`,
      async (req: Request, res: Response) => {
        try {
          const userToken = req.headers.authorization;
          if (!userToken) {
            return res.status(401).json({ ok: false, error: 'Missing Authorization header' });
          }

          const url = `${process.env.PARTNER_BASE_URL}${this.controllerName}getPartnerPortalListInBooking`;
          const response = await axios.post(url, req.body, {
            headers: { Authorization: userToken }
          });

          res.json(response.data);
        } catch (err) {
          if (err.response) {
            res.status(err.response.status).json(err.response.data);
          } else {
            res.status(500).json({ ok: false, error: err.message });
          }
        }
      })
  }

  getPartnerPortalByID(app): void {
    app.get(`${this.controllerName}getPartnerPortalByID/:id`,
      async (req: Request, res: Response) => {
        try {
          const userToken = req.headers.authorization;
          if (!userToken) {
            return res.status(401).json({ ok: false, error: 'Missing Authorization header' });
          }

          const id = req.params.id;
          const url = `${process.env.PARTNER_BASE_URL}${this.controllerName}getPartnerPortalByID/${id}`;
          const response = await axios.get(url, {
            headers: { Authorization: userToken }
          });

          res.json(response.data);
        } catch (err) {
          if (err.response) {
            res.status(err.response.status).json(err.response.data);
          } else {
            res.status(500).json({ ok: false, error: err.message });
          }
        }
      })
  }

  getPortalRequestByFile(app): void {
    app.post(`${this.controllerName}getPortalRequestByFile`,
      async (req: Request, res: Response) => {
        try {
          const userToken = req.headers.authorization;
          if (!userToken) {
            return res.status(401).json({ ok: false, error: 'Missing Authorization header' });
          }

          const url = `${process.env.PARTNER_BASE_URL}${this.controllerName}getPortalRequestByFile`;
          const response = await axios.post(url, req.body, {
            headers: { Authorization: userToken }
          });

          res.json(response.data);
        } catch (err) {
          if (err.response) {
            res.status(err.response.status).json(err.response.data);
          } else {
            res.status(500).json({ ok: false, error: err.message });
          }
        }
      })
  }

  getPartnerPortalByFilter(app): void {
    app.post(`${this.controllerName}getPartnerPortalByFilter`,
      async (req: Request, res: Response) => {
        try {
          const userToken = req.headers.authorization;
          if (!userToken) {
            return res.status(401).json({ ok: false, error: 'Missing Authorization header' });
          }

          const url = `${process.env.PARTNER_BASE_URL}${this.controllerName}getPartnerPortalByFilter`;
          const response = await axios.post(url, req.body, {
            headers: { Authorization: userToken }
          });

          res.json(response.data);
        } catch (err) {
          if (err.response) {
            res.status(err.response.status).json(err.response.data);
          } else {
            res.status(500).json({ ok: false, error: err.message });
          }
        }
      })
  }

  getCountPartnerPortalByFilter(app): void {
    app.post(`${this.controllerName}getCountPartnerPortalByFilter`,
      async (req: Request, res: Response) => {
        try {
          const userToken = req.headers.authorization;
          if (!userToken) {
            return res.status(401).json({ ok: false, error: 'Missing Authorization header' });
          }

          const url = `${process.env.PARTNER_BASE_URL}${this.controllerName}getCountPartnerPortalByFilter`;
          const response = await axios.post(url, req.body, {
            headers: { Authorization: userToken }
          });

          res.json(response.data);
        } catch (err) {
          if (err.response) {
            res.status(err.response.status).json(err.response.data);
          } else {
            res.status(500).json({ ok: false, error: err.message });
          }
        }
      })
  }

  updatePartnerPortalStatus(app): void {
    app.put(`${this.controllerName}updatePartnerPortalStatus`,
      async (req: Request, res: Response) => {
        try {
          const userToken = req.headers.authorization;
          if (!userToken) {
            return res.status(401).json({ ok: false, error: 'Missing Authorization header' });
          }

          const url = `${process.env.PARTNER_BASE_URL}${this.controllerName}updatePartnerPortalStatus`;
          const response = await axios.put(url, req.body, {
            headers: { Authorization: userToken }
          });

          res.json(response.data);
        } catch (err) {
          if (err.response) {
            res.status(err.response.status).json(err.response.data);
          } else {
            res.status(500).json({ ok: false, error: err.message });
          }
        }
      })
  }

  getPartnerPortalStatus(app): void {
    app.post(`${this.controllerName}getPartnerPortalStatus`,
      async (req: Request, res: Response) => {
        try {
          const userToken = req.headers.authorization;
          if (!userToken) {
            return res.status(401).json({ ok: false, error: 'Missing Authorization header' });
          }

          const url = `${process.env.PARTNER_BASE_URL}/predata/getPredataByCriterial`;
          const response = await axios.post(url, req.body, {
            headers: { Authorization: userToken }
          });

          res.json(response.data);
        } catch (err) {
          if (err.response) {
            res.status(err.response.status).json(err.response.data);
          } else {
            res.status(500).json({ ok: false, error: err.message });
          }
        }
      })
  }

  getPartnerUserList(app): void {
    app.post(`${this.controllerName}getPartnerUserList`,
      async (req: Request, res: Response) => {
        try {
          const userToken = req.headers.authorization;
          if (!userToken) {
            return res.status(401).json({ ok: false, error: 'Missing Authorization header' });
          }

          const url = `${process.env.PARTNER_BASE_URL}/user/getPartnerUserList`;
          const response = await axios.post(url, req.body, {
            headers: { Authorization: userToken }
          });

          res.json(response.data);
        } catch (err) {
          if (err.response) {
            res.status(err.response.status).json(err.response.data);
          } else {
            res.status(500).json({ ok: false, error: err.message });
          }
        }
      })
  }

  getPartnerPortalOffice(app): void {
    app.post(`${this.controllerName}getPartnerPortalOffice`,
      async (req: Request, res: Response) => {
        try {
          const userToken = req.headers.authorization;
          if (!userToken) {
            return res.status(401).json({ ok: false, error: 'Missing Authorization header' });
          }

          const url = `${process.env.PARTNER_BASE_URL}/offices/getAllOffices`;
          const response = await axios.post(url, req.body, {
            headers: { Authorization: userToken }
          });

          res.json(response.data);
        } catch (err) {
          if (err.response) {
            res.status(err.response.status).json(err.response.data);
          } else {
            res.status(500).json({ ok: false, error: err.message });
          }
        }
      })
  }

  getEnterBatchPartnerReport(app): void {
    app.post(`${this.controllerName}getEnterBatchPartnerReport`,
      async (req: Request, res: Response) => {
        try {
          const userToken = req.headers.authorization;
          if (!userToken) {
            return res.status(401).json({ ok: false, error: 'Missing Authorization header' });
          }

          const url = `${process.env.PARTNER_BASE_URL}${this.controllerName}getEnterBatchPartnerReport`;
          const response = await axios.post(url, req.body, { headers: { Authorization: userToken } });

          if (response.data && response.data.status === Status.success) {
            response.data.body = await this.getBookingCustomerByID(response.data.body);
          }

          res.json(response.data);
        } catch (err) {
          if (err.response) {
            res.status(err.response.status).json(err.response.data);
          } else {
            res.status(500).json({ ok: false, error: err.message });
          }
        }
      })
  }

  getExpensePartnerReport(app): void {
    app.post(`${this.controllerName}getExpensePartnerReport`,
      async (req: Request, res: Response) => {
        try {
          const userToken = req.headers.authorization;
          if (!userToken) {
            return res.status(401).json({ ok: false, error: 'Missing Authorization header' });
          }

          const url = `${process.env.PARTNER_BASE_URL}${this.controllerName}getExpensePartnerReport`;
          const response = await axios.post(url, req.body, { headers: { Authorization: userToken } });

          if (response.data && response.data.status === Status.success) {
            response.data.body = await this.getExpensePartnerBookingByID(response.data.body);
          }

          res.json(response.data);
        } catch (err) {
          if (err.response) {
            res.status(err.response.status).json(err.response.data);
          } else {
            res.status(500).json({ ok: false, error: err.message });
          }
        }
      })
  }

  // get customer name by booking ID and enrich the partner portal data
  async getBookingCustomerByID(partnerPortal: any[]): Promise<any[]> {
    const portalPromise = await Promise.all(
      partnerPortal.map(async (portal) => {
        try {
          if (portal.bookingID) {
            let bookingRes = await getCustomRepository(BookingRepository).getBookingCustomerPartnerByID(portal.bookingID);
            if (bookingRes.status === Status.success && bookingRes.body?.length > 0) {
              let booking = bookingRes.body[0];
              portal["ExpenseBillableEntity"] = booking?.customer?.name;
              delete portal["bookingID"];

            } else {
              portal["ExpenseBillableEntity"] = null;
              delete portal["bookingID"];
            }
          }

          if (portal.ExpenseAmount) {
            portal.ExpenseAmount = Number(Number(portal.ExpenseAmount).toFixed(2));
          }

          return portal;
        } catch (error) {
          console.error(`Error enriching portal ${portal.ID}:`, error);
          return portal;
        }
      })
    );

    const result = await Promise.all(portalPromise);
    return result;
  }

  // get customer name by booking ID and enrich the partner portal data
  async getExpensePartnerBookingByID(partnerPortal: any[]): Promise<any[]> {
    const portalPromise = await Promise.all(
      partnerPortal.map(async (portal) => {
        try {
          if (portal.bookingID) {
            let bookingRes = await getCustomRepository(BookingRepository).getBookingCustomerPartnerByID(portal.bookingID);
            if (bookingRes.status === Status.success && bookingRes.body?.length > 0) {
              let booking = bookingRes.body[0];
              portal["CONSIGNEE"] = booking?.consignee?.name;
              portal["OPERATION"] = booking?.operation?.lastName + ' ' + booking?.operation?.firstName;
              portal["CTNR#"] = booking?.numberOfContainer ?? 0;
              delete portal["bookingID"];

            } else {
              portal["CONSIGNEE"] = null;
              portal["OPERATION"] = null;
              portal["CTNR#"] = 0;
              delete portal["bookingID"];
            }

            let userRes = await getCustomRepository(UserRepository).getApproveUserByID(portal.APPROVE_BY);
            if (userRes.status === Status.success && userRes.body?.length > 0) {
              let user = userRes.body[0];
              portal["APPROVE_BY"] = user?.lastName + ' ' + user?.firstName;
            } else {
              portal["APPROVE_BY"] = null;
            }
          }

          if (portal.AMOUNT) {
            portal.AMOUNT = Number(Number(portal.AMOUNT).toFixed(2));
          }

          return portal;
        } catch (error) {
          console.error(`Error enriching portal ${portal.ID}:`, error);
          return portal;
        }
      })
    );

    const result = await Promise.all(portalPromise);
    return result;
  }

  async saveDataImportPartnerRequest(app): Promise<void> {
    app.post(`${this.controllerName}saveDataImportPartnerRequest`,
      async (req: Request, res: Response) => {
        try {
          const userToken = req.headers.authorization;
          if (!userToken) {
            return res.status(401).json({ ok: false, error: 'Missing Authorization header' });
          }

          const url = `${process.env.PARTNER_BASE_URL}${this.controllerName}saveDataImportPartnerRequest`;
          const response = await axios.post(url, req.body, {
            headers: { Authorization: userToken }
          });

          res.json(response.data);
        } catch (err) {
          if (err.response) {
            res.status(err.response.status).json(err.response.data);
          } else {
            res.status(500).json({ ok: false, error: err.message });
          }
        }
      })
  }

}