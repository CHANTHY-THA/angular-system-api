import { Repository, EntityRepository, getCustomRepository } from 'typeorm';
import { Customer } from '../entity/customer.entity';
import { ResponseBody } from './responseBody';
import { Status } from '../../controller/base.controller';
import { CustomerTypeRepository } from './customer.type.repository';
import { MandatoryCustomerRepository } from './mandatory.customer.repository';

@EntityRepository(Customer)
export class CustomerRepository extends Repository<Customer> {
    async addCustomers(customer: Customer) {
        try {
            let response = new ResponseBody();
            let dataExistByName = await this.checkExistingCustomerByName(customer);
            let dataExistByEmail = await this.checkExistingCustomerByEmail(customer);
            let mandatoryData = customer.mandatoryData;
            await getCustomRepository(MandatoryCustomerRepository).saveMandatoryCustomer(mandatoryData);
            customer.mandatoryData = mandatoryData;

            if (dataExistByEmail.body[0] == 0 && dataExistByName.body[0] == 0) {
                // response = customer.ID == undefined ? await this.saveNew(customer) : await this.updateCustomer(customer);
                response = await this.saveNew(customer);
                this.addCustomerType(customer);
            } else if ((dataExistByName.body[0] >= 1 || dataExistByEmail.body[0] >= 1)) {
                // ================Check customer name and email with validation============
                if (customer.ID) {
                    let dataExist = await this.checkDataExistingCustomer(customer);
                    if (dataExist.body[0] == 1) {
                        response = await this.saveNew(customer);
                        this.addCustomerType(customer);
                    } else {
                        response.body = ["Data is Existed, Please try again!"];
                        response.status = Status.logic_error;
                    }

                } else if (dataExistByName.body[0] >= 1 && dataExistByEmail.body[0] == 0) {
                    response.body = ["Customer name is Existed, Please Try again!"];
                    response.status = Status.logic_error;

                } else if (dataExistByName.body[0] == 0 && dataExistByEmail.body[0] >= 1) {
                    response.body = ["Email is Existed, Please Try again!"];
                    response.status = Status.logic_error;

                } else {
                    response.body = ["Customer name & Email is Existed, Please Try again!"];
                    response.status = Status.logic_error;
                }
            }
            return Promise.resolve(response);
        }
        catch (error) {
            return Promise.resolve(error);
        }
    }

    async saveNew(customer: Customer) {
        let response = new ResponseBody();
        try {
            await this.save(customer);
            response.body = [Status.success];
            response.status = Status.success;
            return await Promise.resolve(response);
        } catch (error) {
            response.body = [error.message];
            response.status = Status.logic_error;
            return await Promise.resolve(response);
        }
    }

    // async updateCustomer(customer: Customer) {
    //     let response = new ResponseBody();
    //     if (customer.ID != undefined) {
    //         try {
    //             await this.update({ ID: customer.ID }, {
    //                 name: customer.name,
    //                 email1: customer.email1,
    //                 email2: customer.email2,
    //                 telephone1: customer.telephone1,
    //                 telephone2: customer.telephone2,
    //                 address1: customer.address1,
    //                 address2: customer.address2,
    //                 webSite: customer.webSite,
    //                 country: customer.country,
    //                 countryCode: customer.countryCode,
    //                 isCustomer: customer.isCustomer,
    //                 city: customer.city,
    //                 nameKH: customer.nameKH,
    //                 contactName: customer.contactName,
    //                 VATNo: customer.VATNo,
    //                 VATNo2: customer.VATNo2,
    //                 contactPhone: customer.contactPhone,
    //                 modifyBy: customer.modifyBy,
    //                 modifyDate: customer.modifyDate,
    //                 duration: customer.duration
    //             });
    //             response.body = ["Success"];
    //             response.status = Status.success;
    //             return await Promise.resolve(response);
    //         } catch (error) {
    //             response.body = [error.message];
    //             response.status = Status.logic_error;
    //             return await Promise.resolve(response);
    //         }
    //     }
    // }

    addCustomerType(customer: Customer) {
        customer.customerType.forEach((async ele => {
            ele.customer = customer;
            await getCustomRepository(CustomerTypeRepository).addCustomerTypes(ele);
        }));
    }

    // =======================Check existing customer with email=============================
    async checkDataExistingCustomer(customer: Customer) {
        let response = new ResponseBody<any>();
        try {
            const res = await this.createQueryBuilder("customer")
                .where("REPLACE(lower(email1),' ','') = :email or REPLACE(lower(name),' ','') = :customerName and customer.isActive = 1",
                    { "email": "" + customer.email1.toLowerCase().replace(/\s+/g, ""), "customerName": "" + customer.name.toLowerCase().replace(/\s+/g, "") })
                .getCount();
            response.body = [res];
            response.status = Status.success;
            return await Promise.resolve(response);
        } catch (error) {
            response.body = [-1];
            response.status = Status.logic_error;
            return await Promise.resolve(response);
        }
    }

    // =======================Check existing email=============================
    async checkExistingCustomerByEmail(customer: Customer) {
        let response = new ResponseBody<any>();
        try {
            const res = await this.createQueryBuilder("customer")
                .where("REPLACE(lower(email1),' ','') = :email and REPLACE(lower(name),' ','') = :customerName and customer.isActive = 1",
                    { "email": "" + customer.email1.toLowerCase().replace(/\s+/g, ""), "customerName": "" + customer.name.toLowerCase().replace(/\s+/g, "") })
                .getCount();
            response.body = [res];
            response.status = Status.success;
            return await Promise.resolve(response);
        } catch (error) {
            response.body = [-1];
            response.status = Status.logic_error;
            return await Promise.resolve(response);
        }
    }

    // =========================Check existing customer==========================
    async checkExistingCustomerByName(customer: Customer) {
        let response = new ResponseBody<any>();
        try {
            const res = await this.createQueryBuilder("customer")
                .where("REPLACE(lower(name),' ','') = :customerName and customer.isActive = 1",
                    { "customerName": "" + customer.name.toLowerCase().replace(/\s+/g, "") })
                .getCount();
            response.body = [res];
            response.status = Status.success;
            return await Promise.resolve(response);
        } catch (error) {
            response.body = [-1];
            response.status = Status.logic_error;
            return await Promise.resolve(response);
        }
    }

    /**
  * @method getCustomerByType
  */
    getCustomerByType(customerType): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            return this.createQueryBuilder("customer")
                .innerJoin("customer.customerType", "customerType")
                .leftJoinAndSelect("customer.mandatoryData", "mandatoryData")
                .where("customerType.predataID = :customerType and customer.isActive=1", { customerType: customerType })
                .getMany().then(result => {
                    resBody.body = result;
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

    /**
     * @param customerID 
     */
    async removeCustomer(customerID: number) {
        try {
            return await this.update({ ID: customerID }, { isActive: 0 })
                .then(res => {
                    let response = new ResponseBody<any>();
                    response.body = ["Deleted"]
                    response.status = Status.success
                    return Promise.resolve(response);
                })
                .catch(error => {
                    let response = new ResponseBody<any>();
                    response.body = [error.message]
                    response.status = Status.logic_error
                    return Promise.resolve(response);
                })
        }
        catch (error) {
            return Promise.resolve(error)
        }
    }

    /**
         * @method getListCustomers
         * @param pageIndex 
         * @param pageSize 
     */
    getListCustomers(pageIndex, pageSize): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            resBody.status = Status.success
            return this.createQueryBuilder("customer")
                .skip(pageIndex)
                .take(pageSize)

                .orderBy("customer.createDate", "DESC")
                .where("customer.isActive=1")
                .getMany()
                .then(x => {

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

    /**
     * getCountCustomer
     */
    getCountCustomers(): Promise<any> {
        try {
            return this.createQueryBuilder("customer").getCount().then(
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


    /**
   * @method findCustomerByID
   * @param ID 
   */
    async findCustomerByID(ID: number) {
        try {
            return this.createQueryBuilder("customer")
                .leftJoinAndSelect("customer.customerType", "customerType")
                .leftJoinAndSelect("customer.mandatoryData", "mandatoryData")
                .where("customer.ID=:ID and customer.isActive=1", { ID: ID })
                .getOne()
                .then(x => {
                    let res: ResponseBody<any> = new ResponseBody()
                    res.body = [x]
                    console.log(x)
                    res.status = Status.success
                    return Promise.resolve(res)
                })
                .catch(error => {
                    let resBody: ResponseBody<any> = new ResponseBody()
                    resBody.status = Status.server_error
                    resBody.body = [error.message]
                    return Promise.resolve(resBody)
                })
        }
        catch (error) {
            let resBody: ResponseBody<any> = new ResponseBody()
            resBody.status = Status.server_error
            resBody.body = [error.message]
            return Promise.resolve(resBody)
        }
    }


    /**
     * @method getCustomerByName
     * @param customerName - partial customer name to search (spaces ignored, case-insensitive)
     */
    async getCustomerByName(customerName: string): Promise<any> {
        const resBody = new ResponseBody();
        try {
            const normalized = customerName.toLowerCase().replace(/\s+/g, '');
            const limit = parseInt(process.env.limit_size, 10) || 50;

            const result = await this.createQueryBuilder('customer')
                .leftJoinAndSelect('customer.customerType', 'customerType')
                .leftJoinAndSelect('customer.mandatoryData', 'mandatoryData')
                .where("REPLACE(LOWER(customer.name), ' ', '') LIKE :pname AND customer.isActive = 1", {
                    pname: `%${normalized}%`,
                })
                .take(limit)
                .getMany();

            resBody.status = Status.success;
            resBody.body = result;

        } catch (error) {
            resBody.status = Status.server_error;
            resBody.body = [error.message];
        }
        return resBody;
    }

    /**
   * @method getListCustomerExport
   * @param ID 
   */
    // get_CustomerListExport
    async getListCustomerExport() {
        try {
            return this.query("CALL get_CustomerListExport();")
                .then(x => {
                    let res: ResponseBody<any> = new ResponseBody()
                    res.body = x[0]
                    res.status = Status.success
                    return Promise.resolve(res)
                })
                .catch(error => {
                    let resBody: ResponseBody<any> = new ResponseBody()
                    resBody.status = Status.server_error
                    resBody.body = [error.message]
                    return Promise.resolve(resBody)
                })
        }
        catch (error) {
            let resBody: ResponseBody<any> = new ResponseBody()
            resBody.status = Status.server_error
            resBody.body = [error.message]
            return Promise.resolve(resBody)
        }
    }


    /**
   * @method getAllConsignee
   * @param ID 
   */
    // get_CustomerListExport
    async getAllConsignee() {
        try {
            return this.createQueryBuilder("customer")
                .leftJoinAndSelect("customer.customerType", "customerType")
                .where("customerType.predataID = 85 and customer.isActive = 1", {})
                .getMany()
                .then(x => {
                    let res: ResponseBody<any> = new ResponseBody()
                    res.body = x
                    console.log(x)
                    res.status = Status.success
                    return Promise.resolve(res)
                })
                .catch(error => {
                    let resBody: ResponseBody<any> = new ResponseBody()
                    resBody.status = Status.server_error
                    resBody.body = [error.message]
                    return Promise.resolve(resBody)
                })
        }
        catch (error) {
            let resBody: ResponseBody<any> = new ResponseBody()
            resBody.status = Status.server_error
            resBody.body = [error.message]
            return Promise.resolve(resBody)
        }
    }

}