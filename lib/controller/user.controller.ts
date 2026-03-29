import { Request, Response } from "express";
import { getCustomRepository } from 'typeorm';
import { UserRepository } from '../orm/repository/user.repository';
import { AuthenticationHandler } from "../authorization/AuthenticationHandler";
import { ResponseBody } from "../orm/repository/responseBody";
import { baseController, Status } from './base.controller';
import { FileUploadService } from "../services/uploadFileService";
import * as path from "path";
import * as fs from "fs";
import * as SftpClient from "ssh2-sftp-client";
require('dotenv').config();
const axios = require('axios');

export class UserController extends baseController {

  constructor() {
    super()
    this.controllerName = "/User/"
  }

  /**
  * @method getListUsers
  * @param app 
  */
  public logIn(app): void {
    app.post('/user/login', new AuthenticationHandler().token);
  }

  // login to partner portal
  public loginPortal(app): void {
    let response = new ResponseBody();
    app.post(this.controllerName + 'loginPortal',
      async (req: Request, res: Response) => {
        try {
          const { username, password } = req.body || {};
          if (!username || !password) {
            response.body = ['username and password are required'];
            response.status = Status.logic_error;
            return res.status(400).json(response);
          }

          const body = {
            username: username,
            password: password,
          };

          const headers = {
            client_id: process.env.PARTNER_CLIENT_ID,
            key: process.env.PARTNER_CLIENT_KEY,
          };

          const partnerRes = await axios.post(`${process.env.PARTNER_BASE_URL}/user/login`, body, { headers });
          res.json(partnerRes.data);
        } catch (err) {
          if (err.response) {
            res.status(err.response.status).json(err.response.data);
          } else {
            res.status(500).json({ ok: false, error: err.message });
          }
        }
      });
  }

  /**
  * @method addUser
  * @param app 
  */
  public addUser(app): void {
    app
      .post(this.controllerName + "addUser",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let user = req.body
          getCustomRepository(UserRepository).addUser(user).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
  * @method updateUser
  * @param app 
  */
  public updateUser(app): void {
    app.post(this.controllerName + "updateUser",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all])
      },
      (req: Request, res: Response) => {
        getCustomRepository(UserRepository).updateUser(req.body).then(
          qb => { res.send(qb) }
        )
      })
  }

  /**
   * @method getUserByGroups
   * @param app 
   */
  public getUserByGroups(app): void {
    app
      .post(this.controllerName + "getUserByGroups",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let groupID = req.body.groupID
          getCustomRepository(UserRepository).getUserByGroups(groupID).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
   * @method getListUserByPosition
   * @param app 
   */
  public getListUserByPosition(app): void {
    app
      .post(this.controllerName + "getListUserByPosition",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let positionID = req.body.positionID
          getCustomRepository(UserRepository).getListUserByPosition(positionID).then(
            qb => { res.send(qb) }
          )
        })
  }

  public getListUserOperation(app): void {
    app
      .post(this.controllerName + "getListUserOperation",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let isViewAll = req.body.permission
          let operationID = req.body.operationID
          getCustomRepository(UserRepository).getListUserOperation(operationID, isViewAll).then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
   * @method getAllListUser
   * @param app 
   */
  public getAllListUser(app): void {
    app
      .post(this.controllerName + "getAllListUser",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(UserRepository).getAllListUser().then(
            qb => { res.send(qb) }
          )
        })
  }

  /**
   * @method getListUsers
   * @param app 
   */
  public getListUsers(app): void {
    app.post(this.controllerName + "getListUsers",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all])
      },
      (req: Request, res: Response) => {
        getCustomRepository(UserRepository).getListUsers(req.body).then(
          qb => { res.send(qb) }
        )
      })
  }



  /**
   * @method : getListUsersByType
   * @param app 
   */
  public getListUsersByType(app): void {
    app
      .post(this.controllerName + "getListUsersByType",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let userType = req.body.userType
          console.log(userType)
          getCustomRepository(UserRepository).getListUsersByType(userType).then(
            qb => { res.send(qb) }
          )
        })
  }




  /**
   * @method getCountUser
   * @param app 
   */
  public getCountUsers(app): void {
    app
      .post(this.controllerName + "getCountUsers",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(UserRepository).getCountUsers()
            .then(
              qb => { res.send(qb) }
            )
        })
  }

  /**
   * @method 
   */
  public findUserByID(app): void {
    app
      .post(this.controllerName + "findUserByID",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let ID = req.body.ID;
          getCustomRepository(UserRepository).findUserByID(ID)
            .then(
              qb => {
                res.send(qb)
              }
            )
        })
  }

  /**
   * @method removeUserByID
   * @param userID
   */
  public removeUserByID(app): void {
    app
      .post(this.controllerName + "removeUserByID",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let ID = req.body.ID;
          getCustomRepository(UserRepository).removeUserByID(ID)
            .then(
              qb => { res.send(qb) }
            )
        })
  }

  /**
   * @method getUserByName
   * @param userID
   */
  public getUserByName(app): void {
    app
      .post(this.controllerName + "getUserByName",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let name = req.body.userName;
          getCustomRepository(UserRepository).getUserByName(name)
            .then(
              qb => { res.send(qb) }
            )
        })
  }

  /**
   * @method updatePassword
   * @param updated
   */
  public updatePassword(app): void {
    app
      .post(this.controllerName + "updatePassword",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let ID = req.body.ID;
          let oldPassword = req.body.oldPassword;
          let dbPassword = req.body.dbPassword;
          let newPassword = req.body.newPassword;
          let expirationDate = req.body.expirationDate;
          getCustomRepository(UserRepository).updatePassword(ID, oldPassword, dbPassword, newPassword, expirationDate)
            .then(
              qb => { res.send(qb) }
            )
        })
  }

  public resetPassword(app): void {
    app
      .post(this.controllerName + "resetPassword",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let ID = req.body.ID;
          let newPassword = req.body.newPassword;
          getCustomRepository(UserRepository).resetPassword(ID, newPassword)
            .then(
              qb => { res.send(qb) }
            )
        })
  }

  changePassword(app): void {
    app
      .post(this.controllerName + "changePassword",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let ID = req.body.ID;
          let oldPassword = req.body.oldPassword;
          let newPassword = req.body.newPassword;
          let expirationDate = req.body.expirationDate;
          getCustomRepository(UserRepository).changePassword(ID, oldPassword, newPassword, expirationDate)
            .then(
              qb => { res.send(qb) }
            )
        })
  }

  /**
 * @method getListOperationBooking
 * @param userID
 */
  public getListOperationBooking(app): void {
    app
      .post(this.controllerName + "getListOperationBooking",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          const operationID: number = req.body.operationID;
          const isDepartment: boolean = req.body.isDepartment;
          const isViewAll: boolean = req.body.isViewAll;
          const departmentID: number = req.body.departmentID;
          const departmentList: number[] = req.body.departmentList?.length > 0
            ? req.body.departmentList
            : [departmentID];
          getCustomRepository(UserRepository).getListOperationBooking(operationID, isDepartment, isViewAll, departmentList)
            .then(
              qb => { res.send(qb) }
            )
        })
  }

  /**
 * @method getListOperationExpense
 * @param userID
 */
  public getListOperationExpense(app): void {
    app
      .post(this.controllerName + "getListOperationExpense",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let operationID = req.body.operationID;
          let isViewAll = req.body.isViewAll;
          getCustomRepository(UserRepository).getListOperationExpense(operationID, isViewAll)
            .then(
              qb => { res.send(qb) }
            )
        })
  }

  /**
 * @method getListOperationThcRequest
 * @param userID
 */
  public getListOperationThcRequest(app): void {
    app
      .post(this.controllerName + "getListOperationThcRequest",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let operationID = req.body.operationID;
          let isViewAll = req.body.isViewAll;
          getCustomRepository(UserRepository).getListOperationThcRequest(operationID, isViewAll)
            .then(
              qb => { res.send(qb) }
            )
        })
  }

  /**
 * @method getListOperationBilling
 * @param userID
 */
  public getListOperationBilling(app): void {
    app
      .post(this.controllerName + "getListOperationBilling",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          let operationID = req.body.userID;
          let departmentID = req.body.departmentID;
          let isDepartment = req.body.isDepartment;
          let isViewAll = req.body.isViewAll;
          getCustomRepository(UserRepository).getListOperationBilling(operationID, departmentID, isDepartment, isViewAll)
            .then(
              qb => { res.send(qb) }
            )
        })
  }

  /**
 * @method getListUserDutyTax
 * @param userID
 */
  public getListUserDutyTax(app): void {
    app
      .post(this.controllerName + "getListUserDutyTax",
        (req, res, next) => {
          this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
        },
        (req: Request, res: Response) => {
          getCustomRepository(UserRepository).getListUserDutyTax(req.body)
            .then(
              qb => { res.send(qb) }
            )
        })
  }

  public getListUserPaymentVoucher(app): void {
    app.post(this.controllerName + "getListUserPaymentVoucher",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
      },
      (req: Request, res: Response) => {
        getCustomRepository(UserRepository).getListUserPaymentVoucher(req.body)
          .then(
            qb => { res.send(qb) }
          )
      })
  }

  public getListUserContainerCost(app): void {
    app.post(this.controllerName + "getListUserContainerCost",
      (req, res, next) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all])
      },
      (req: Request, res: Response) => {
        getCustomRepository(UserRepository).getListUserContainerCost(req.body).then(
          qb => { res.send(qb) }
        )
      })
  }

  public getUserImage(app): void {
    app.get(this.controllerName + "getUserImage",
      async (req: Request, res: Response) => {
        const userImage = req.query.userImage as string;
        if (!userImage || userImage.trim() === '') {
          return res.status(400).json({ status: "error", message: "userImage is required" });
        }

        const tmpDir = path.join(process.cwd(), "tmp");
        if (!fs.existsSync(tmpDir)) {
          fs.mkdirSync(tmpDir, { recursive: true });
        }

        const tempFilePath = path.join(tmpDir, `${Date.now()}-${path.basename(userImage)}`);
        const sftp = new SftpClient();

        try {
          await sftp.connect({
            host: process.env.SERVER_IP,
            port: 22,
            username: process.env.SERVER_USER,
            privateKey: new FileUploadService().getPrivateKey(),
          });

          const remoteFilePath = path.posix.join(
            process.env.DESTINATION_FILES_STORE || "",
            "upload_profile",
            userImage
          );

          let resolvedFileName = userImage;

          const exists = await sftp.exists(remoteFilePath);
          if (!exists) {
            // Exact match not found — try prefix match: uuid_timestamp.ext
            const dirPath = path.posix.join(process.env.DESTINATION_FILES_STORE || "", "upload_profile");
            const ext = path.extname(userImage).toLowerCase();
            const baseName = path.basename(userImage, path.extname(userImage));
            const fileList: any[] = await sftp.list(dirPath);
            const matched = fileList.find(
              (f: any) => f.name.startsWith(baseName + '_') && f.name.toLowerCase().endsWith(ext)
            );
            if (!matched) {
              await sftp.end();
              return res.status(404).json({ status: "error", message: "User image not found on server" });
            }
            resolvedFileName = matched.name;
          }

          const finalRemotePath = path.posix.join(
            process.env.DESTINATION_FILES_STORE || "",
            "upload_profile",
            resolvedFileName
          );
          await sftp.fastGet(finalRemotePath, tempFilePath);
          await sftp.end();

          const ext = path.extname(userImage).toLowerCase();
          const mimeTypes: { [key: string]: string } = {
            '.jpg': 'image/jpeg',
            '.jpeg': 'image/jpeg',
            '.png': 'image/png'
          };
          const contentType = mimeTypes[ext] || 'application/octet-stream';

          res.setHeader("Content-Type", contentType);
          res.setHeader("Content-Disposition", `inline; filename="${path.basename(userImage)}"`);

          res.sendFile(tempFilePath, (err: any) => {
            fs.unlink(tempFilePath, () => {
              if (err) console.error("Send file error:", err);
            });
          });

        } catch (error: any) {
          try { await sftp.end(); } catch { }
          console.error("Error fetching user image from SFTP:", error);
          res.status(500).json({ status: "error", message: error.message || "Failed to fetch user image" });
        }
      }
    );
  }

  public getApproveUserByID(app): void {
    app.get(this.controllerName + "api/getApproveUserByID/:id",
      // (req, res, next) => {
      //   this.mddileWare.authori_attr(req, res, next, [this.roles_all])
      // },
      (req: Request, res: Response) => {
        getCustomRepository(UserRepository).getApproveUserByID(parseInt(req.params.id)).then(
          qb => { res.send(qb) }
        )
      })
  }

  // // outhorization setting
  // /**
  //  * @method removeUserByID
  //  * @param userID
  //  */
  // public addClientAuhtorization(app): void {
  //   app
  //     .post(this.controllerName + "addClientAuhtorization",
  //       (req, res, next) => {
  //         this.mddileWare.authori_attr(req, res, next, [this.roles_all],)
  //       },
  //       (req: Request, res: Response) => {
  //         let u = req.body;
  //         getCustomRepository(ClientOAuth2Repository).addClientAuhtorization(u)
  //           .then(
  //             qb => { res.send(qb) }
  //           )
  //       })
  // }


}