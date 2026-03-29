import { BusinessPartner } from '../entity/businesspartner';
import { EntityRepository } from 'typeorm';
import { Repository } from 'typeorm';
import { ResponseBody } from '../../orm/repository/responseBody';
import { Status } from '../../controller/base.controller';

@EntityRepository(BusinessPartner)
export class BusinessPartnerRepository extends Repository<BusinessPartner> {

    async getAllBusinessPartners(): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const result = await this.createQueryBuilder("business")
                .leftJoinAndSelect("business.businessType", "businessType")
                .where("business.isActive=1")
                .getMany();
            resBody.body = result;
            resBody.status = Status.success;
            return await Promise.resolve(resBody);

        } catch (error) {
            console.log(error);
            resBody.status = Status.server_error;
            resBody.body = [error];
            return Promise.resolve(resBody);
        }
    }

    getCountBusinessPartner() {
        try {
            return this.createQueryBuilder("biz").getCount().then(
                x => {
                    let res: ResponseBody<any> = new ResponseBody()
                    res.status = Status.success
                    res.body = [x]
                    return Promise.resolve(res)
                }
            )
        } catch (error) {
            let res: ResponseBody<any> = new ResponseBody()
            res.status = Status.server_error
            res.body = [error]
            return Promise.resolve(res)
        }
    }

    getListBusinessPartner(pageIndex, pageSize): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            resBody.status = Status.success
            return this.createQueryBuilder("biz")
                .skip(pageIndex)
                .take(pageSize)
                .where("biz.isActive=1")
                .orderBy("ID", "DESC")
                .getMany().then(x => {

                    let rr: ResponseBody<any> = new ResponseBody()
                    rr.body = x
                    rr.status = Status.success
                    return Promise.resolve(rr)
                })
                .catch(err => {
                    let rr: ResponseBody<any> = new ResponseBody()
                    rr.body = [err]
                    rr.status = Status.logic_error
                    return Promise.resolve(rr)
                });
        } catch (error) {
            console.log(error)
            resBody.status = Status.server_error
            resBody.body = [error]
            return Promise.resolve(resBody);
        }
    }

    async getBusinessPartnerByID(ID: number): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const result = await this.createQueryBuilder("biz")
                .where("biz.ID = :ID", { ID: ID })
                .getOne();
            resBody.body = [result];
            resBody.status = Status.success;
            return await Promise.resolve(resBody);

        } catch (error) {
            console.log(error);
            resBody.status = Status.server_error;
            resBody.body = [error];
            return Promise.resolve(resBody);
        }
    }

    removeBusinessPartnerByID(ID: number) {
        let response = new ResponseBody<any>();
        try {
            return this.update({ ID: ID }, { isActive: 0 })
                .then(res => {
                    response.body = ["Remove"]
                    response.status = Status.success
                    return Promise.resolve(response);
                })
                .catch(error => {
                    response.body = [error.message]
                    response.status = Status.logic_error
                    return Promise.resolve(response);
                })
        }
        catch (error) {
            response.status = Status.server_error
            response.body = [error.message]
            return Promise.resolve(response);
        }
    }

    async saveBusinessPartner(biz: BusinessPartner) {
        let response = new ResponseBody<any>();
        try {
            let dataExistingByEmail = await this.checkExistingByEmail(biz);
            let dataExistingByName = await this.checkExistingBizPartnerByName(biz);
            let dataExist = await this.checkDataExistingBizPartner(biz);

            if (dataExistingByEmail.body[0] == 0 && dataExistingByName.body[0] == 0) {
                response = await this.saveNewBusiness(biz);

            } else if (dataExistingByName.body[0] >= 1 || dataExistingByEmail.body[0] >= 1) {
                if (biz.ID) {
                    if (dataExist.body[0] == 1) {
                        response = await this.saveNewBusiness(biz);
                    } else {
                        response.body = ["Data is Existed, Please try again!"];
                        response.status = Status.logic_error;
                    }
                } else if (dataExistingByEmail.body[0] >= 1 && dataExistingByName.body[0] == 0) {
                    response.body = ["Email is Existed, Please Review again!"];
                    response.status = Status.logic_error;

                } else if (dataExistingByName.body[0] >= 1 && dataExistingByEmail.body[0] == 0) {
                    response.body = ["Name is Existed, Please Review again!"];
                    response.status = Status.logic_error;

                } else if (dataExistingByName.body[0] >= 1 && dataExistingByEmail.body[0] >= 1) {
                    response.body = ["Business Partner name & Email is Existed, Please Try again!"];
                    response.status = Status.logic_error;

                } else {
                    response.body = ["Something went wrong, Please Try again!"];
                    response.status = Status.logic_error;
                }
            }

            return Promise.resolve(response);
        }
        catch (error) {
            response.status = Status.server_error;
            response.body = [error.message];
            return Promise.resolve(response);
        }
    }

    async saveBizPartnerFromPortal(biz: BusinessPartner) {
        let response = new ResponseBody<any>();
        try {
            let dataExistingByEmail = await this.checkExistingByEmail(biz);
            let dataExistingByName = await this.checkExistingBizPartnerByName(biz);
            let existedPartner = await this.getExistingBizPartner(biz);
            biz.ID = existedPartner.body[0] ? existedPartner.body[0].ID : biz.ID;

            if (dataExistingByEmail.body[0] == 0 && dataExistingByName.body[0] == 0) {
                await this.saveNewBusiness(biz);
            } else if (dataExistingByName.body[0] >= 1 || dataExistingByEmail.body[0] >= 1) {
                if (biz.ID) {
                    if (existedPartner.body.length == 1 && !existedPartner.body[0].userServiceID) {
                        response = await this.updateBizPartnerFromPortal(biz);
                    } else {
                        response.body = ["Data is Existed, Please try again!"];
                        response.status = Status.logic_error;
                    }
                } else if (dataExistingByEmail.body[0] >= 1 && dataExistingByName.body[0] == 0) {
                    response.body = ["Email is Existed, Please Review again!"];
                    response.status = Status.logic_error;

                } else if (dataExistingByName.body[0] >= 1 && dataExistingByEmail.body[0] == 0) {
                    response.body = ["Name is Existed, Please Review again!"];
                    response.status = Status.logic_error;

                } else if (dataExistingByName.body[0] >= 1 && dataExistingByEmail.body[0] >= 1) {
                    response.body = ["Business Partner name & Email is Existed, Please Try again!"];
                    response.status = Status.logic_error;

                } else {
                    response.body = ["Something went wrong, Please Try again!"];
                    response.status = Status.logic_error;
                }
            }
            return Promise.resolve(response);
        }
        catch (error) {
            response.status = Status.server_error;
            response.body = [error.message];
            return Promise.resolve(response);
        }
    }

    async getExistingBizPartner(biz: BusinessPartner) {
        let response = new ResponseBody<any>();
        try {
            const res = await this.createQueryBuilder("business")
                .where("(REPLACE(lower(email),' ','') = :pemail or REPLACE(lower(name),' ','') = :pname or REPLACE(lower(nationalIDCard), ' ', '') = :idCard) and business.isActive = 1",
                    { "pemail": "" + biz.email.toLowerCase().replace(/\s+/g, ""), "pname": "" + biz.name.toLowerCase().replace(/\s+/g, ""), "idCard": "" + biz.nationalIDCard.toLowerCase().replace(/\s+/g, "") })
                .getMany()
            response.body = res;
            response.status = Status.success;
            return Promise.resolve(response);
        } catch (error) {
            console.log("BusinessRepository -> addBusiness" + error);
            return Promise.resolve(error);
        }
    }

    async checkDataExistingBizPartner(biz: BusinessPartner) {
        let response = new ResponseBody<any>();
        try {
            const res = await this.createQueryBuilder("business")
                .where("(REPLACE(lower(email),' ','') = :pemail or REPLACE(lower(name),' ','') = :pname) and business.isActive = 1",
                    { "pemail": "" + biz.email.toLowerCase().replace(/\s+/g, ""), "pname": "" + biz.name.toLowerCase().replace(/\s+/g, "") })
                .getCount()
            response.body = [res];
            response.status = Status.success;
            return Promise.resolve(response);
        } catch (error) {
            console.log("BusinessRepository -> addBusiness" + error);
            return Promise.resolve(error);
        }
    }

    async checkExistingByEmail(biz: BusinessPartner) {
        let response = new ResponseBody<any>();
        try {
            const res = await this.createQueryBuilder("business")
                .where("REPLACE(lower(email),' ','') = :pemail and business.isActive = 1",
                    { "pemail": "" + biz.email.toLowerCase().replace(/\s+/g, "") })
                .getCount()
            response.body = [res];
            response.status = Status.success;
            return Promise.resolve(response);
        }
        catch (error) {
            return Promise.resolve(error)
        }
    }

    async getBizPartnerByName(name: string): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const res = await this.createQueryBuilder("bizPartner")
                .where("REPLACE(lower(name),' ','') like :pname and bizPartner.isActive = 1",
                    { "pname": "%" + name.toLowerCase().replace(/\s+/g, "") + '%' })
                .getMany();

            resBody.body = res;
            resBody.status = Status.success;
            return await Promise.resolve(resBody);

        } catch (error) {
            resBody.body = [error];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }

    async saveNewBusiness(biz: BusinessPartner) {
        let response = new ResponseBody();
        try {
            await this.save(biz);
            response.body = ["Success"];
            response.status = Status.success;
            return Promise.resolve(response);

        } catch (error) {
            response.body = [error.message];
            response.status = Status.logic_error;
            return Promise.resolve(response);
        }
    }

    async updateBizPartnerFromPortal(biz: BusinessPartner) {
        let response = new ResponseBody();
        try {
            await this.update({ ID: biz.ID }, {
                company: biz.company,
                position: biz.position,
                telephone: biz.telephone,
                handPhone: biz.handPhone,
                email: biz.email,
                fax: biz.fax,
                website: biz.website,
                description: biz.description,
                nationalIDCard: biz.nationalIDCard,
                bankNumber: biz.bankNumber,
                bankName: biz.bankName,
                userServiceID: biz.userServiceID,
                address: biz.address,
                businessTypeID: biz.businessTypeID
            });

            response.body = ['Partner updated successfully'];
            response.status = Status.success;
            return await Promise.resolve(response);
        } catch (error) {
            response.body = [error.message];
            response.status = Status.logic_error;
            return await Promise.resolve(response);
        }
    }

    async checkExistingBizPartnerByName(bizPartner: BusinessPartner) {
        let response = new ResponseBody<any>();
        try {
            const result = await this.createQueryBuilder("business")
                .where("REPLACE(lower(name),' ','') = :pname and business.isActive = 1",
                    { "pname": "" + bizPartner.name.toLowerCase().replace(/\s+/g, "") })
                .getCount()
            response.body = [result];
            response.status = Status.success;
            return Promise.resolve(response);
        } catch (error) {
            console.log("CustomerRepository -> addCustomer" + error);
            response.status = Status.logic_error;
            response.body = [error];
            return Promise.resolve(error);
        }
    }
}