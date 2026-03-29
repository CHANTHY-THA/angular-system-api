import * as path from "path";
import * as fs from "fs";
import { Status } from "../controller/base.controller";
import { getCustomRepository } from "typeorm";
import { FileUploadRepository } from "../orm/repository/file_upload.repository";
import { FileUploadModel } from "../orm/entity/file_upload.entity";
import { ResponseBody } from "../orm/repository/responseBody";
import *as dotenv from "dotenv";
import *as SftpClient from "ssh2-sftp-client";

dotenv.config();


export class FileUploadService {
    private sftp: SftpClient;
    private remoteHost: string;
    private username: string;
    private remoteDir: string;
    private remoteHostGetFile: string;

    constructor() {
        this.sftp = new SftpClient();
        this.remoteHost = (process.env.SERVER_IP || "").trim();
        this.remoteHostGetFile = (process.env.SERVER_IP_GET_FILE || "").trim();
        this.username = (process.env.SERVER_USER || "").replace(/["']/g, "").trim();
        this.remoteDir = (process.env.DESTINATION_FILES_STORE || "").trim();

        if (!this.remoteHost || !this.username || !this.remoteDir) {
            console.error("Missing environment variables: SERVER_IP, SERVER_USER, DESTINATION_FILES_STORE");
        }
    }

    public getPrivateKey(): string {
        console.log("=== Loading SSH Private Key ===");

        const inlineKey = process.env.SFTP_PRIVATE_KEY?.trim();
        if (inlineKey && inlineKey.startsWith("-----BEGIN")) {
            console.log("✓ Using inline SSH private key from environment variable");
            const key = inlineKey.replace(/\\n/g, "\n");
            console.log("Private key first line:", key.split("\n")[0]);
            console.log("Private key last line:", key.split("\n").filter(l => l.trim()).pop());
            return key.endsWith("\n") ? key : key + "\n";
        }

        // Fallback: local path (for dev)
        const keyPaths = [
            process.env.SSH_KEY_PATH_SERVER,
            path.join(process.env.HOME || process.env.USERPROFILE || "", ".ssh", "id_rsa"),
        ].filter(Boolean) as string[];

        for (const keyPath of keyPaths) {
            if (fs.existsSync(keyPath)) {
                console.log(`✓ Using SSH key from file: ${keyPath}`);
                return fs.readFileSync(keyPath, "utf8");
            }
        }

        throw new Error(" No SSH private key found (check SFTP_PRIVATE_KEY or SSH_KEY_PATH_SERVER)");
    }

    async uploadFile(file: Express.Multer.File | undefined, serviceID?: string, pathName?: string): Promise<ResponseBody<any>> {
        const resBody = new ResponseBody<any>();
        const repo = getCustomRepository(FileUploadRepository);

        try {
            if (!file) {
                resBody.status = Status.logic_error;
                resBody.body = ["No file provided"];
                return resBody;
            }

            if (!pathName) {
                resBody.status = Status.logic_error;
                resBody.body = ["Folder name is required"];
                return resBody;
            }

            // Define folder-specific remote directory
            const targetFolder = path.posix.join(this.remoteDir, pathName);

            // extra original name and slice extension add date
            const timestamp = Date.now();
            const extension = path.extname(file.originalname); // get extension
            const baseName = path.basename(file.originalname, extension);

            const remoteFileName = `${baseName}_${timestamp}${extension}`;
            const remoteFilePath = path.posix.join(targetFolder, remoteFileName);

            console.log(`Connecting to ${this.remoteHost} as ${this.username}...`);
            const privateKey = this.getPrivateKey();

            await this.sftp.connect({
                host: this.remoteHost,
                port: 22,
                username: this.username,
                privateKey,
            });

            // Ensure folder exists before upload
            const exists = await this.sftp.exists(targetFolder);
            if (!exists) {
                await this.sftp.mkdir(targetFolder, true); // recursive create
                console.log(`Created folder: ${targetFolder}`);
            }

            // Upload from buffer
            await this.sftp.put(file.buffer, remoteFilePath);
            console.log(`Uploaded to remote: ${remoteFilePath}`);
            await this.sftp.end();

            // Save metadata
            const entity = new FileUploadModel();
            entity.fileName = remoteFileName;
            entity.size = file.size.toString();
            entity.serviceID = serviceID;
            entity.pathName = pathName;
            entity.created = new Date();

            await repo.saveFilesUpload(entity);

            resBody.status = Status.success;
            resBody.body = [{
                message: "File uploaded successfully",
                pathName,
                fileName: remoteFileName,
                size: formatFileSize(file.size),
                serviceID,
                url: `${this.remoteHostGetFile}/${pathName}/${remoteFileName}`
            }];

            return resBody;
        } catch (err: any) {
            console.error("Error in uploadFile service:", err);
            resBody.status = Status.logic_error;
            resBody.body = ["Failed to upload file: " + (err.message || "Unknown error")];
            return resBody;
        } finally {
            try { await this.sftp.end(); } catch (_) { }
        }
    }

    async removeFile(ID: number): Promise<ResponseBody<any>> {
        const resBody = new ResponseBody<any>();
        const repo = getCustomRepository(FileUploadRepository);

        try {
            if (!ID) {
                resBody.status = Status.logic_error;
                resBody.body = ["File ID is required."];
                return resBody;
            }

            //Get file record from DB
            const fileRecord = await repo.findOne({ where: { ID } });

            if (!fileRecord) {
                resBody.status = Status.logic_error;
                resBody.body = [`File with ID ${ID} not found in database.`];
                return resBody;
            }

            // Connect to SFTP
            console.log(`Connecting to SFTP server ${this.remoteHost}...`);
            const privateKey = this.getPrivateKey();
            await this.sftp.connect({
                host: this.remoteHost,
                port: 22,
                username: this.username,
                privateKey,
            });

            // Check if file exists before deleting
            // const remoteFilePath = path.posix.join(this.remoteDir, fileRecord.fileName);
            const remotePath = `${this.remoteDir}/${fileRecord.pathName}/${fileRecord.fileName}`;
            console.log("Remote Path: ", remotePath);

            const exists = await this.sftp.exists(remotePath);
            console.log("Exist File: ", !exists);

            if (!exists) {
                console.warn(`Remote file not found: ${remotePath}`);
                resBody.body = [`Remote file not found: ${remotePath}`];
                resBody.status = Status.server_error;
                return resBody;
            }

            await this.sftp.delete(remotePath);
            //lose SFTP connection
            await this.sftp.end();

            //Remove from DB after remove file success
            await repo.remove(fileRecord);

            resBody.status = Status.success;
            resBody.body = [
                {
                    message: exists
                        ? "File removed successfully from server and database."
                        : "File not found on remote server, but record removed from database.",
                    fileName: fileRecord.fileName,
                    fileID: fileRecord.ID,
                },
            ];

            return resBody;
        } catch (err: any) {
            console.error("Error removing file:", err);
            resBody.status = Status.server_error;
            resBody.body = ["Failed to remove file: " + (err.message || "Unknown error")];
            return resBody;
        } finally {
            try { await this.sftp.end(); } catch (_) { }
        }
    }

}

function formatFileSize(bytes: number): string {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + " KB";
    if (bytes < 1024 * 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(2) + " MB";
    return (bytes / (1024 * 1024 * 1024)).toFixed(2) + " GB";
}
