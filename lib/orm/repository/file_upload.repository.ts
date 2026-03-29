import { EntityRepository, getCustomRepository, Repository } from 'typeorm';
import { ResponseBody } from './responseBody';
import { Status } from '../../controller/base.controller';
import { FileUploadModel } from '../entity/file_upload.entity';
import * as dotenv from 'dotenv';
dotenv.config();
const SERVER_IP_GET_FILE = process.env.SERVER_IP_GET_FILE || "localhost";

@EntityRepository(FileUploadModel)
export class FileUploadRepository extends Repository<FileUploadModel> {
    async saveFilesUpload(fileRequest: FileUploadModel) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            await this.save(fileRequest);
            resBody.status = Status.success;
            resBody.body = ["Success"];
            return Promise.resolve(resBody);
        } catch (error) {
            console.error('Error saving to database:', error);
            resBody.status = Status.server_error;
            resBody.body = [error.message];
            return Promise.resolve(resBody);
        }
    }

    async getFilesUpload() {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const files = await this.find();
            const filesWithUrl = files.map((f: FileUploadModel) => ({
                ...f,
                url: `${SERVER_IP_GET_FILE}/files/${f.fileName}`
            }));
            resBody.status = Status.success;
            resBody.body = filesWithUrl;
            return Promise.resolve(resBody);
        } catch (error) {
            console.error('Error getting files from database:', error);
            resBody.status = Status.server_error;
            resBody.body = [error.message];
            return Promise.resolve(resBody);
        }
    }

    async getFilesUploadByName(fileName: string) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const file = await this.findOne({ fileName: fileName });
            resBody.status = Status.success;
            resBody.body = [file];
            return Promise.resolve(resBody);
        } catch (error) {
            console.error('Error getting file from database:', error);
            resBody.status = Status.server_error;
            resBody.body = [error.message];
        }
    }

}