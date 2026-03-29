import { Repository } from "typeorm";
import { Truck } from "../entity/truck.entity";
import { EntityRepository } from 'typeorm';
import { ResponseBody } from './responseBody';
import { Status } from '../../controller/base.controller';

@EntityRepository(Truck)
export class TruckRepository extends Repository<Truck> {

    async saveTruck(truck: Truck) {
        let response: ResponseBody<any> = new ResponseBody();
        try {
            let dataExistPlateNo = await this.checkExistingPlateNo(truck);

            if (dataExistPlateNo.body[0] == 0) {
                response = truck.ID == undefined ? await this.saveNewTruck(truck) : await this.updateTruck(truck);
            } else if (dataExistPlateNo.body[0] == 1 && truck.ID != undefined) {
                response = await this.updateTruck(truck);
            }
            else if (dataExistPlateNo.body[0] > 0) {
                response.status = Status.logic_error;
                response.body = ["PlatNo existed."];
            }

            return Promise.resolve(response);

        } catch (error) {
            response.status = Status.server_error;
            response.body = [error.message];
            return Promise.resolve(response);
        }
    }

    async saveNewTruck(truck: Truck) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const result = await this.save(truck);
            resBody.status = Status.success;
            resBody.body = [result];
            return Promise.resolve(resBody);
        } catch (error) {
            resBody.status = Status.server_error;
            resBody.body = [error.message];
            return Promise.resolve(resBody);
        }
    }

    async removeTruck(id: number) {
        let res: ResponseBody<any> = new ResponseBody();
        try {
            await this.update({ ID: id }, { status: 0 });
            res.status = Status.success;
            res.body = [Status.success];
            return Promise.resolve(res);
        } catch (error) {
            res.status = Status.server_error;
            res.body = [error.message];
            return Promise.resolve(res);
        }
    }

    async getTruckList(filter: FilterReportModel) {
        let res: ResponseBody<any> = new ResponseBody();
        try {
            const result = await this.createQueryBuilder("truck")
                .skip(filter.pageIndex)
                .take(filter.pageSize)
                .orderBy("truck.ID", "DESC")
                .where("status=1")
                .getMany()

            res.body = result;
            res.status = Status.success;
            return Promise.resolve(res);
        } catch (error) {
            res.body = [error];
            res.status = Status.server_error;
            return Promise.resolve(res);
        }
    }

    async getCountTrucks() {
        let res: ResponseBody<any> = new ResponseBody();
        try {
            const result = await this.createQueryBuilder("truck")
                .where("status=1")
                .getCount()

            res.body = [result];
            res.status = Status.success;
            return Promise.resolve(res);
        } catch (error) {
            res.body = [error];
            res.status = Status.server_error;
            return Promise.resolve(res);
        }
    }

    async getAllTruck() {
        let res: ResponseBody<any> = new ResponseBody()
        try {
            return await this.createQueryBuilder("truck")
                // .leftJoinAndSelect("truck.bizPartner", "bizPartner")
                .orderBy("truck.ID", "DESC")
                .where("status=1")
                .getMany()
                .then(x => {
                    res.body = x
                    res.status = Status.success
                    return Promise.resolve(res)
                })
                .catch(error => {
                    res.body = [error]
                    res.status = Status.logic_error
                    return Promise.resolve(res)
                })
        }
        catch (error) {
            res.body = [error]
            res.status = Status.server_error
            return Promise.resolve(res)
        }
    }

    async getListTruck() {
        let res: ResponseBody<any> = new ResponseBody()
        try {
            return await this.createQueryBuilder("truck")
                .getMany()
                .then(x => {
                    res.body = x
                    res.status = Status.success
                    return Promise.resolve(res)
                })
                .catch(error => {
                    res.body = [error]
                    res.status = Status.logic_error
                    return Promise.resolve(res)
                })
        }
        catch (error) {
            res.body = [error]
            res.status = Status.server_error
            return Promise.resolve(res)
        }
    }

    async getListTruckByDriver() {
        let res: ResponseBody<any> = new ResponseBody();
        try {
            const x = await this.createQueryBuilder("truck")
                .select("truck")
                //  .addSelect("driver.lastName")
                //  .addSelect("driver.firstName")
                //  .addSelect("driver.telephone1")
                .addSelect("truck.plateNo")
                //  .innerJoin("truck.driver","driver")
                // .where("user.positionID='21'")
                .getMany();
            res.body = x;
            res.status = Status.success;
            return await Promise.resolve(res);
        } catch (error) {
            res.body = [error];
            res.status = Status.success;
            return await Promise.resolve(res);
        }
    }

    async getTruckByPlateNo(plateNo: string) {
        let res: ResponseBody<any> = new ResponseBody();
        try {
            const result = await this.createQueryBuilder("truck")
                .where("REPLACE(lower(plateNo),' ','') like :pname", {
                    pname: '%' + plateNo.toLowerCase().replace(/\s+/g, "") + '%'
                })
                .getMany()

            res.body = result;
            res.status = Status.success;
            return Promise.resolve(res);
        } catch (error) {
            res.body = [error];
            res.status = Status.logic_error;
            return Promise.resolve(res);
        }
    }

    async getTruckByID(id: number) {
        let res: ResponseBody<any> = new ResponseBody();
        try {
            const result = await this.createQueryBuilder("truck")
                .where("truck.ID=:ID and truck.status = 1 ", { ID: id })
                .getOne()

            res.body = [result];
            res.status = Status.success;
            return Promise.resolve(res);
        }
        catch (error) {
            res.body = [error];
            res.status = Status.logic_error;
            return Promise.resolve(res);
        }
    }

    async updateTruck(truck: Truck) {
        let response = new ResponseBody();
        if (truck.ID != undefined) {
            try {
                await this.update({ ID: truck.ID }, {
                    model: truck.model,
                    weight: truck.weight,
                    plateNo: truck.plateNo,
                    status: truck.status,
                });
                response.body = ["Success"];
                response.status = Status.success;
                return await Promise.resolve(response);
            } catch (error) {
                response.body = [error.message];
                response.status = Status.logic_error;
                return await Promise.resolve(response);
            }
        }
    }

    async checkExistingPlateNo(truck: Truck) {
        let response = new ResponseBody<any>();
        try {
            return await this.createQueryBuilder("truck")
                .where("REPLACE(lower(plateNo),' ','') = :pname and truck.status = 1 ", {
                    pname: "" + truck.plateNo.toLowerCase().replace(/\s+/g, "").replace(/[\u200B-\u200D\uFEFF]/g, "")
                })
                .getCount()
                .then(res => {
                    response.body = [res];
                    response.status = Status.success;
                    return Promise.resolve(response);
                }).catch(error => {
                    response.body = [-1];
                    response.status = Status.logic_error;
                    return Promise.resolve(response);
                })
        } catch (error) {
            console.log(error)
            return Promise.resolve(error)
        }
    }
}