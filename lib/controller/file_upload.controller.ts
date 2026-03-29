import { baseController } from "./base.controller";
import { FileUploadService } from "../services/uploadFileService";
import { getCustomRepository } from "typeorm";
import { FileUploadRepository } from "../orm/repository/file_upload.repository";
import * as path from "path";
import * as fs from "fs";
import * as SftpClient from "ssh2-sftp-client";
import * as dotenv from "dotenv";
import { ResponseBody } from "../orm/repository/responseBody";

dotenv.config()

const multer = require("multer");

export class FileUploadController extends baseController {
  private fileUploadService: FileUploadService;
  private upload: any;
  resBody: ResponseBody<any> = new ResponseBody();

  constructor() {
    super();
    this.controllerName = "/UploadFiles/";
    this.fileUploadService = new FileUploadService();

    // Configure multer with file size limit
    this.upload = multer({
      storage: multer.memoryStorage(),
      limits: {
        fileSize: 5 * 1024 * 1024,
      }
    });
  }

  public saveFilesUpload(app: any): void {
    app.post(
      this.controllerName + "saveFilesUpload",
      (req: any, res: any, next: any) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      this.upload.any(),
      async (req: any, res: any) => {
        try {
          const serviceID = req.body.serviceID || req.query.serviceID;
          const pathName = req.body.pathName || req.query.pathName;
          const files = req.files;

          // console.log(`Received ${files.length} file(s) for serviceID: ${serviceID} in folder ${pathName}`);

          const responses = [];
          for (const file of files) {
            const result = await this.fileUploadService.uploadFile(file, serviceID, pathName);
            if (result.status === "success") {
              responses.push(result.body[0]);
            } else {
              responses.push({
                fileName: file.originalname,
                status: "error",
                message: result.body[0],
              });
            }
          }

          res.status(200).send({
            status: "success",
            message: `Successfully uploaded ${responses.length} file(s) to folder ${pathName}`,
            files: responses,
          });
        } catch (error: any) {
          console.error("Controller error:", error);
          res.status(500).send({
            status: "error",
            message: "Internal Server Error: " + (error.message || "Unknown error"),
          });
        }
      }
    );
  }

  public getFilesUpload(app: any): void {
    app.post(
      this.controllerName + "getFilesUpload",
      (req: any, res: any, next: any) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      async (req: any, res: any) => {
        const result = await getCustomRepository(FileUploadRepository).getFilesUpload();
        if (result.status === "success") {
          res.status(200).send(result);
        } else {
          res.status(400).send(result);
        }
      }
    );
  }

  // public getFilesUploadByName(app: any) {
  //   app.get(this.controllerName + "getFilesUploadByName/:pathName/:fileName",
  //     async (req: any, res: any) => {
  //       const { pathName, fileName } = req.params;
  //       const localTempPath = path.join(process.cwd(), "tmp", fileName);

  //       if (!fs.existsSync(path.join(process.cwd(), "tmp"))) {
  //         fs.mkdirSync(path.join(process.cwd(), "tmp"));
  //       }

  //       const sftp = new SftpClient();
  //       try {
  //         await sftp.connect({
  //           host: process.env.SERVER_IP,
  //           port: 22,
  //           username: process.env.SERVER_USER,
  //           privateKey: this.fileUploadService.getPrivateKey(),
  //         });

  //         // Correctly reference folder inside destination store
  //         const remoteFilePath = path.posix.join(
  //           process.env.DESTINATION_FILES_STORE || "",
  //           pathName,
  //           fileName
  //         );

  //         const exists = await sftp.exists(remoteFilePath);
  //         if (!exists) {
  //           return res.status(404).json({ status: "error", message: "File not found on server" });
  //         }

  //         await sftp.fastGet(remoteFilePath, localTempPath);
  //         await sftp.end();

  //         res.sendFile(localTempPath, {}, (err) => {
  //           fs.unlinkSync(localTempPath);
  //           if (err) console.error("Error sending file:", err);
  //         });

  //       } catch (error: any) {
  //         console.error("Error fetching file from SFTP:", error);
  //         res.status(500).send({ status: "error", message: error.message || "Failed to fetch file" });
  //       }
  //     });
  // }

  public getFilesUploadByName(app: any) {
    app.get(this.controllerName + "getFilesUploadByName",
      async (req: any, res: any) => {
        const pathName = req.query.pathName;
        const fileName = req.query.fileName;

        const tmpDir = path.join(process.cwd(), "tmp");

        if (!fs.existsSync(tmpDir)) {
          fs.mkdirSync(tmpDir, { recursive: true });
        }

        // ✅ Unique temp file (avoid collision)
        const tempFilePath = path.join(
          tmpDir,
          `${Date.now()}-${path.basename(fileName)}`
        );

        const sftp = new SftpClient();

        try {
          await sftp.connect({
            host: process.env.SERVER_IP,
            port: 22,
            username: process.env.SERVER_USER,
            privateKey: this.fileUploadService.getPrivateKey(),
          });

          const remoteFilePath = path.posix.join(
            process.env.DESTINATION_FILES_STORE || "",
            pathName,
            fileName
          );

          const exists = await sftp.exists(remoteFilePath);
          if (!exists) {
            await sftp.end();
            return res
              .status(404)
              .json({ status: "error", message: "File not found on server" });
          }

          await sftp.fastGet(remoteFilePath, tempFilePath);
          await sftp.end();

          // Detect MIME type from file extension
          const ext = path.extname(fileName).toLowerCase();
          const mimeTypes: { [key: string]: string } = {
            '.jpg': 'image/jpeg',
            '.jpeg': 'image/jpeg',
            '.png': 'image/png',
            '.gif': 'image/gif',
            '.webp': 'image/webp',
            '.pdf': 'application/pdf',
          };
          const contentType = mimeTypes[ext] || 'application/octet-stream';

          res.setHeader("Content-Type", contentType);
          res.setHeader(
            "Content-Disposition",
            `inline; filename="${path.basename(fileName)}"`
          );

          res.sendFile(tempFilePath, (err: any) => {
            fs.unlink(tempFilePath, () => {
              if (err) console.error("Send file error:", err);
            });
          });

        } catch (error: any) {
          try {
            await sftp.end();
          } catch { }

          console.error("Error fetching file from SFTP:", error);
          res
            .status(500)
            .json({ status: "error", message: error.message || "Failed to fetch file" });
        }
      }
    );
  }

  public removeFilesByID(app: any) {
    app.post(
      this.controllerName + "removeFilesByID",
      (req: any, res: any, next: any) => {
        this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
      },
      async (req: any, res: any) => {
        try {
          const { ID } = req.body;
          const service = new FileUploadService();
          const result = await service.removeFile(ID);

          res.status(200).send(result);
        } catch (error: any) {
          console.error("Controller error:", error);
          res.status(500).send({
            status: "error",
            message: "Internal Server Error: " + (error.message || "Unknown error"),
          });
        }
      }
    );
  }

}