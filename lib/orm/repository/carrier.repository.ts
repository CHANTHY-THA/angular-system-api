import { Carrier } from '../entity/carrier.entity';
import { PreDefinedField } from '../entity/preDefinedField.entity';
import { EntityRepository, getRepository, Repository } from 'typeorm';
import { ResponseBody } from './responseBody';
import { Status } from '../../controller/base.controller';

@EntityRepository(Carrier)
export class CarrierRepository extends Repository<Carrier> {

    async addCarrier(carrier: Carrier) {
        let response = new ResponseBody();
        try {
            let dataExist = await this.checkExistingCarrier(carrier);
            if (dataExist.body[0] == 0) {
                response = carrier.ID == undefined ? await this.saveCarrier(carrier) : await this.updateCarrier(carrier);
            } else if (dataExist.body[0] == 1 && carrier.ID != undefined) {
                response = await this.updateCarrier(carrier)
            } else {
                response.body = ["Carrier is Existed, Please Review again!"];
                response.status = Status.logic_error;
            }

            return response;
        }
        catch (error) {
            response.body = [error.message];
            response.status = Status.server_error;
            return response;
        }
    }

    async saveCarrier(carrier: Carrier) {
        let response = new ResponseBody();
        try {
            await this.save(carrier)
            response.body = [Status.success];
            response.status = Status.success;
            return response;
        } catch (error) {
            response.body = [error.message];
            response.status = Status.logic_error;
            return response;
        }
    }

    async updateCarrier(carrier: Carrier) {
        let response = new ResponseBody();
        try {
            await this.update({ ID: carrier.ID }, carrier);
            response.body = ["Success"];
            response.status = Status.success;
            return await Promise.resolve(response);
        } catch (error) {
            response.body = [error.message];
            response.status = Status.logic_error;
            return await Promise.resolve(response);
        }
    }

    async getAllCarriers(): Promise<any> {
        let resBody = new ResponseBody();
        try {
            const result = await this.createQueryBuilder("carrier")
                .leftJoinAndSelect("carrier.type", "type")
                .orderBy("carrier.ID", "DESC")
                .where("carrier.status = 1")
                .getMany();
            resBody.body = result;
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (error) {
            resBody.status = Status.server_error;
            resBody.body = [error];
            return resBody;
        }
    }

    async getListCarriers(pageIndex, pageSize): Promise<any> {
        let resBody = new ResponseBody();
        try {
            const [data, total] = await this.createQueryBuilder("carrier")
                .leftJoinAndSelect("carrier.type", "type")
                .skip(pageIndex)
                .take(pageSize)
                .orderBy("carrier.ID", "DESC")
                .where("carrier.status = 1")
                .getManyAndCount();
            resBody.body = [{ data, total }];
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (error) {
            resBody.status = Status.server_error;
            resBody.body = [error];
            return resBody;
        }
    }


    async getCarriersByID(ID: number): Promise<any> {
        let resBody = new ResponseBody();
        try {
            const result = await this.createQueryBuilder("carrier")
                .where("carrier.ID = :ID and carrier.status = 1", { ID: ID })
                .getMany();

            resBody.body = result;
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (error) {
            console.log(error);
            resBody.status = Status.server_error;
            resBody.body = [error];
            return resBody;
        }
    }

    async checkExistingCarrier(carrier: Carrier) {
        let response = new ResponseBody();
        try {
            const result = await this.createQueryBuilder("carrier")
                .where("REPLACE(lower(company),' ','') = :company", {
                    "company": "" + carrier.company.toLowerCase().replace(/\s+/g, "")
                })
                .getCount()
            response.body = [result];
            response.status = Status.success;
            return response;
        }
        catch (error) {
            response.body = [error.message];
            response.status = Status.server_error;
            return response;
        }
    }

    async removeCarrier(ID: number) {
        let res = new ResponseBody();
        try {
            await this.update({ ID: ID }, { status: 0 });
            res.body = [Status.success];
            res.status = Status.success;
            return await Promise.resolve(res);
        } catch (error) {
            res.status = Status.server_error;
            res.body = [error];
            return res;
        }
    }

    async importCarrier(rows: any[]): Promise<any> {
        const resBody: ResponseBody<any> = new ResponseBody();

        if (!Array.isArray(rows) || rows.length === 0) {
            resBody.status = Status.logic_error;
            resBody.body = ['No data to import'];
            return resBody;
        }

        const successRows: any[] = [];
        const failedRows: any[] = [];

        // Pre-load all carrier_type predata for lookup
        const carrierTypes = await getRepository(PreDefinedField)
            .createQueryBuilder('pre')
            .where('pre.criterial = :criterial AND pre.status = 1', { criterial: 'carrier_type' })
            .getMany();

        try {
            for (const row of rows) {
                try {
                    const company = row['COMPANY']?.trim() ?? '';
                    const name = row['NAME']?.trim() ?? '';
                    const typeValue = row['TYPE']?.trim() ?? '';
                    const telephone = row['TELEPHONE']?.trim() ?? '';
                    const email = row['EMAIL']?.trim() ?? '';
                    const address = row['ADDRESS']?.trim() ?? '';

                    if (!company) {
                        failedRows.push({ ...row, ERROR: 'COMPANY is required' });
                        continue;
                    }

                    if (!typeValue) {
                        failedRows.push({ ...row, ERROR: 'TYPE is required' });
                        continue;
                    }

                    // Resolve TYPE value to predata ID
                    const matchedType = carrierTypes.find(
                        t => t.value?.trim().toLowerCase() === typeValue.toLowerCase()
                    );
                    
                    if (!matchedType) {
                        failedRows.push({ ...row, ERROR: `TYPE "${typeValue}" not found in carrier_type predata` });
                        continue;
                    }

                    const existing = await this.createQueryBuilder('carrier')
                        .where('REPLACE(lower(carrier.company), \' \', \'\') = :company', {
                            company: company.toLowerCase().replace(/\s+/g, '')
                        })
                        .andWhere('carrier.status = 1')
                        .getOne();

                    if (existing) {
                        failedRows.push({ ...row, ERROR: `"${company}" already exists` });
                        continue;
                    }

                    const carrier = new Carrier();
                    carrier.company = company;
                    carrier.name = name;
                    carrier.typeID = matchedType.ID;
                    carrier.telephone = telephone;
                    carrier.email = email;
                    carrier.address = address;
                    carrier.fax = '';
                    carrier.position = '';
                    carrier.status = 1;

                    await this.save(carrier);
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

    async getCarrierByName(name: string): Promise<any> {
        let res: ResponseBody<any> = new ResponseBody();
        try {
            const result = await this.createQueryBuilder("carrier")
                .leftJoinAndSelect("carrier.type", "type")
                .where("(REPLACE(lower(name),' ','') like :name or REPLACE(lower(company),' ','') like :company) and carrier.status = 1", {
                    "name": '%' + name.toLowerCase().replace(/\s+/g, "") + '%', "company": "%" + name.toLowerCase().replace(/\s+/g, "%")
                })
                .getMany();

            res.body = result;
            res.status = Status.success;
            return await Promise.resolve(res);

        } catch (error) {
            res.body = [error];
            res.status = Status.server_error;
            return res;
        }
    }
}