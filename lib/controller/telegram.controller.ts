import { getCustomRepository } from 'typeorm';
import { ResponseBody } from '../orm/repository/responseBody';
import { baseController, Status } from './base.controller';
import { Request, Response } from "express";
import { FleetOrderRepository } from '../orm/repository/fleetOrder.repository';
import { FleetBizPartnerRepository } from '../orm/repository/fleet_bizPartner.repository';
require('dotenv').config();
const axios = require('axios');
const https = require('https');
const jwt = require("jsonwebtoken");

const secretKey = "99596168-f64f-489a-8679-c02eaf7b3d49";
// generate token
const tokenPayload = {
  client_id: "CK9999"
};

const BOT_TOKEN = process.env.TG_BOT_TOKEN;
if (!BOT_TOKEN) {
  throw new Error('Missing TG_BOT_TOKEN in .env');
}
const TG_API = process.env.TG_API;
if (!TG_API) {
  throw new Error('Missing TG_API in .env');
}
const TELEGRAM_API = `${TG_API}${BOT_TOKEN}`;

const agent = new https.Agent({
  rejectUnauthorized: false
});

export class TelegramController extends baseController {
  constructor() {
    super()
    this.controllerName = "/api/telegram/"
  }

  sendFleetOrder(app) {
    let response = new ResponseBody();
    app.post(this.controllerName + 'sendFleetOrder',
      // (req, res, next) => {
      //   this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
      // },
      async (req: Request, res: Response) => {
        try {
          const { chatId, text, parseMode, disableWebPagePreview, serviceID } = req.body || {};
          if (!chatId || !text) {
            response.body = ['chatId and text are required'];
            response.status = Status.logic_error;
            return res.status(400).json(response);
          }

          // Generate JWT valid for 1 week
          const token = jwt.sign(tokenPayload, secretKey, { expiresIn: "7d" });
          // url
          const url = `${process.env.PARTNER_URL}/pages/fleet/${serviceID}/${token}`;

          const payload = {
            chat_id: chatId,
            text,
            parse_mode: parseMode || 'HTML',
            disable_web_page_preview: disableWebPagePreview ?? true,
            reply_markup: {
              "inline_keyboard": [
                [
                  { "text": "✅ Confirm", "callback_data": "confirm", "url": `${url}/Confirmed/` },
                  { "text": "❌ Reject", "callback_data": "reject" }
                ]
              ]
            }
          };

          const tgRes = await axios.post(`${TELEGRAM_API}/sendMessage`, payload, { httpsAgent: agent });
          response.body = [tgRes.data];
          response.status = Status.success;
          res.json(response);
        } catch (err) {
          if (err.response) {
            res.status(err.response.status).json(err.response.data);
          } else {
            res.status(500).json({ ok: false, error: err.message });
          }
        }
      });
  }

  sendConfirmPlan(app) {
    let response = new ResponseBody();
    app.post(this.controllerName + 'sendConfirmPlan',
      async (req: Request, res: Response) => {
        try {
          const { serviceID, url } = req.body || {};
          let fleetBiz = await getCustomRepository(FleetBizPartnerRepository).getFleetContainerByServiceID(serviceID);
          let resOrder = await getCustomRepository(FleetOrderRepository).findOrderByOrderID(serviceID);
          let chatId = fleetBiz.body[0].container.bizpartner.groupChatID;
          let message_id = resOrder.body[0].message_id;

          let containerList = [];
          let isCompleteInfo = true;

          fleetBiz.body.map(con => {
            let booking = con.container.booking;
            let formatted = new Date(con.container.pickUpDate).toLocaleDateString('en-GB');
            let container = {
              "ID": con.ID,
              "CKSNFile": booking.CKSNFile,
              "shippingMode": booking.mode?.value,
              "consignee": booking.consignee?.name,
              "containerNo": con.container.containerNo,
              "containerSize": con.container.containerSize,
              "pickUpDate": formatted.replace(/\//g, '-'),
              "ladenDepo": con.container.ladenDepo,
              "emptyDepo": con.container.emptyDepo,
              "destination": con.container.multiDelivery[0]?.address,
              "plateNo": con.plateNo,
              "driverTel": con.driverTel
            }

            if (!container.plateNo || !container.driverTel) {
              isCompleteInfo = false;
            }
            containerList.push(container);
          })

          let text = await this.getConfirmPlan(containerList);
          if (!chatId || !text) {
            response.body = ['chatId and text are required'];
            response.status = Status.logic_error;
            return res.status(400).json(response);
          }

          const payload = {
            chat_id: chatId,
            message_id: message_id,
            text,
            parse_mode: 'HTML',
            disable_web_page_preview: true,
            reply_markup: {
              inline_keyboard: [
                [{ text: "✏️ Edit", callback_data: "edit", "url": `${url}` }]
              ]
            }
          };

          if (!isCompleteInfo) {
            response.body = ['Please update complete plate number and driver tel'];
            response.status = Status.logic_error;
            return res.status(400).json(response);
          }

          const tgRes = await axios.post(`${TELEGRAM_API}/editMessageText`, payload, { httpsAgent: agent });
          response.body = [tgRes.data];
          response.status = Status.success;
          return res.json(response);
        } catch (err) {
          if (err.response) {
            res.status(err.response.status).json(err.response.data);
          } else {
            res.status(500).json({ ok: false, error: err.message });
          }
        }
      });
  }

  getConfirmPlan(containers: any): Promise<any> {
    return new Promise(async resolve => {
      const container = containers[0];
      const containerList = containers
        .map((con, index) => {
          const parts = [
            con.containerNo,
            con.containerSize,
            con.plateNo || undefined,
            con.driverTel || undefined
          ].filter(Boolean);

          return `${index + 1}. ${parts.join(', ')}`;
        })
        .join('\n');

      let textFormat = `<b>Pickup Date:</b> ${container.pickUpDate}
<b>Shipping Mode:</b> ${container.shippingMode}
<b>File Number:</b> ${container.CKSNFile}
<b>Consignee:</b> ${container.consignee}

<b>Containers:</b>
${containerList}

ទំលាក់ទំនិញ: ${container.destination}
លើកសាច់:  ${container.ladenDepo}
ទំលាក់សំបក:  ${container.emptyDepo}

<b>Status: Confirmed</b>`;

      resolve(textFormat)
    });
  }

  onSaveFleetOrder(app): void {
    app.post(this.controllerName + "onSaveFleetOrder",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
      },
      (req: Request, res: Response) => {
        getCustomRepository(FleetOrderRepository).onSaveFleetOrder(req.body).then(
          qb => { res.send(qb) }
        )
      })
  }

  deleteTelegramMessage(app) {
    let response = new ResponseBody();
    app.post(this.controllerName + 'deleteTelegramMessage',
      async (req: Request, res: Response) => {
        try {
          const { chatId, serviceID } = req.body || {};
          let resOrder = await getCustomRepository(FleetOrderRepository).findOrderByOrderID(serviceID);
          let message_id = resOrder.body[0].message_id;

          if (!chatId) {
            response.body = ['chatId are required'];
            response.status = Status.logic_error;
            return res.status(400).json(response);
          }

          const payload = {
            chat_id: chatId,
            message_id: message_id
          }

          const tgRes = await axios.post(`${TELEGRAM_API}/deleteMessage`, payload, { httpsAgent: agent });
          await getCustomRepository(FleetOrderRepository).deleteOrderByID(resOrder.body[0].id);
          response.body = [tgRes.data];
          response.status = Status.success;
          res.json(response);

        } catch (err) {
          if (err.response) {
            res.status(err.response.status).json(err.response.data);
          } else {
            res.status(500).json({ ok: false, error: err.message });
          }
        }
      }
    )
  }

}
