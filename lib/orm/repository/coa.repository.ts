import { EntityRepository, Repository } from 'typeorm';
import { ResponseBody } from './responseBody';
import { Status } from '../../controller/base.controller';
import { Coa } from '../entity/coa.entity';

@EntityRepository(Coa)
export class CoaRepository extends Repository<Coa> {

    async saveCoa(coa: Coa): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            await this.save(coa)
            resBody.body = [Status.success];
            resBody.status = Status.success;
            return Promise.resolve(resBody);

        } catch (error) {
            resBody.status = Status.server_error;
            resBody.body = [error];
            return Promise.resolve(resBody);
        }
    }

    getAllCoas(): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            return this.createQueryBuilder("coa")
                .getMany().then(x => {
                    resBody.body = x
                    resBody.status = Status.success
                    return Promise.resolve(resBody)
                })
                .catch(err => {
                    resBody.body = [err]
                    resBody.status = Status.logic_error
                    return Promise.resolve(resBody)
                });
        } catch (error) {
            resBody.status = Status.server_error
            resBody.body = [error]

            return Promise.resolve(resBody);
        }
    }

    getCoaList(filter: FilterReportModel): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            return this.createQueryBuilder("coa")
                .orderBy("coa.createdDate", "DESC")
                .skip(filter.pageIndex)
                .take(filter.pageSize)

                .where("coa.isActive = 1")
                .getMany().then(x => {
                    resBody.body = x;
                    resBody.status = Status.success;
                    return Promise.resolve(resBody);
                })
                .catch(err => {
                    resBody.body = [err]
                    resBody.status = Status.logic_error
                    return Promise.resolve(resBody)
                });
        } catch (error) {
            resBody.status = Status.server_error
            resBody.body = [error]

            return Promise.resolve(resBody);
        }
    }

    getCountCoa(): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            return this.createQueryBuilder("coa")
                .getCount().then(x => {
                    resBody.body = [x]
                    resBody.status = Status.success
                    return Promise.resolve(resBody)
                })
                .catch(err => {
                    resBody.body = [err]
                    resBody.status = Status.logic_error
                    return Promise.resolve(resBody)
                });
        } catch (error) {
            resBody.status = Status.server_error
            resBody.body = [error]

            return Promise.resolve(resBody);
        }
    }

    getCoaByAccountCode(coa): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            return this.createQueryBuilder("coa")
                .select("coa")
                .where("LOWER(TRIM(coa.Coa_code))=:coa", { coa: coa.trim().toLowerCase() })
                .getOne()
                .then(x => {
                    resBody.body = [x]
                    resBody.status = Status.success
                    return Promise.resolve(resBody)
                })
                .catch(err => {
                    resBody.body = [err]
                    resBody.status = Status.logic_error
                    return Promise.resolve(resBody)
                });
        } catch (error) {
            resBody.status = Status.server_error
            resBody.body = [error]

            return Promise.resolve(resBody);
        }
    }

    async removeCoaByID(ID: number): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            return await this.update({ ID: ID }, { isActive: 0 })
                .then(async res => {
                    resBody.body = [res];
                    resBody.status = Status.success;
                    return Promise.resolve(resBody)
                })
                .catch(error => {
                    resBody.body = [error.message]
                    resBody.status = Status.logic_error
                    return Promise.resolve(resBody)
                })
        } catch (error) {
            resBody.body = [error.message]
            resBody.status = Status.server_error
            return Promise.resolve(resBody)
        }
    }

    async getCoaByFilter(filter: FilterReportModel) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const result = await this.createQueryBuilder("coa")
                .where("(coa.Coa_name like :coaName or coa.Coa_Code like :coaCode) and coa.isActive = 1",
                    { "coaName": '%' + filter.criterial + '%', "coaCode": '%' + filter.criterial + '%' })
                .getMany();

            resBody.body = result;
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (error) {
            resBody.status = Status.server_error;
            resBody.body = [error.message];
            return resBody;
        }
    }

    async importCoa(rows: any[]): Promise<any> {
        const resBody: ResponseBody<any> = new ResponseBody();

        if (!Array.isArray(rows) || rows.length === 0) {
            resBody.status = Status.logic_error;
            resBody.body = ['No data to import'];
            return resBody;
        }

        const successRows: any[] = [];
        const failedRows: any[] = [];

        try {
            for (const row of rows) {
                try {
                    const coaCode = row['COA_CODE']?.trim() ?? '';
                    const coaName = row['COA_NAME']?.trim() ?? '';
                    const coaNameImportPro = row['COA_NAME_IMPORT_PRO']?.trim() ?? '';

                    const existing = await this.createQueryBuilder('coa')
                        .where(
                            'LOWER(TRIM(coa.Coa_code)) = LOWER(:coaCode) OR LOWER(TRIM(coa.Coa_name)) = LOWER(:coaName) OR LOWER(TRIM(coa.Coa_name_import_pro)) = LOWER(:coaNameImportPro)',
                            { coaCode, coaName, coaNameImportPro }
                        )
                        .andWhere('coa.isActive = 1')
                        .getOne();

                    if (existing) {
                        failedRows.push({ ...row, ERROR: `"${coaCode || coaName}" already exists` });
                        continue;
                    }

                    const coa = new Coa();
                    coa.Coa_code = coaCode;
                    coa.Coa_name = coaName;
                    coa.Coa_name_import_pro = coaNameImportPro;
                    coa.Description = row['DESCRIPTION']?.trim() ?? '';
                    coa.Type = row['TYPE']?.trim() ?? '';
                    coa.isActive = 1;

                    await this.save(coa);
                    successRows.push(row);
                } catch (rowError) {
                    failedRows.push({ ...row, ERROR: rowError.message ?? 'Save failed' });
                }
            }

            resBody.status = Status.success;
            resBody.body = [{ success: successRows.length, failed: failedRows.length, successRows, failedRows }];
        } catch (error) {
            resBody.status = Status.server_error;
            resBody.body = [error.message ?? 'Import failed'];
        }

        return resBody;
    }

    async getCoaByID(ID: number) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const result = await this.createQueryBuilder("coa")
                .where("coa.ID=:ID and coa.isActive = 1", { ID: ID })
                .getMany();

            resBody.body = result;
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (error) {
            resBody.status = Status.server_error;
            resBody.body = [error.message];
            return Promise.resolve(resBody);
        }
    }
}