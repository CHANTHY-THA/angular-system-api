import { EntityRepository, getCustomRepository } from 'typeorm';
import { Repository } from 'typeorm';
import { ResponseBody } from './responseBody';
import { Status } from '../../controller/base.controller';
import { FleetBizPartner } from '../entity/fleet_bizPartner.entity';
import { PreDefinedFieldRepository } from './preDefined.repository';
import { FleetOrderRepository } from './fleetOrder.repository';

@EntityRepository(FleetBizPartner)
export class FleetBizPartnerRepository extends Repository<FleetBizPartner> {

    async onSaveFleetBizPartner(fleetBizPartner: FleetBizPartner): Promise<any> {
        let response = new ResponseBody<any>();
        try {
            await this.save(fleetBizPartner);
            response.body = [Status.success];
            response.status = Status.success;
            return Promise.resolve(response);
        } catch (error) {
            console.log(error);
            response.status = Status.server_error;
            response.body = [error.message];
            return Promise.resolve(response);
        }
    }

    async onUpdateFleetBizPartner(fleetBizPartner: any): Promise<any> {
        let response = new ResponseBody<any>();
        try {
            await this.update({ ID: fleetBizPartner.ID },
                {
                    plateNo: fleetBizPartner.plateNo,
                    driverTel: fleetBizPartner.driverTel,
                    driverName: fleetBizPartner.driverName,
                    modifyDate: fleetBizPartner.modifyDate,
                    modify_by: fleetBizPartner.modify_by
                });

            response.body = [Status.success];
            response.status = Status.success;
            return Promise.resolve(response);
        } catch (error) {
            console.log(error);
            response.status = Status.logic_error;
            response.body = [error.message];
            return Promise.resolve(response);
        }
    }

    async checkDataExist(fleetBiz: FleetBizPartner) {
        let response = new ResponseBody<any>();
        try {
            const result = await this.createQueryBuilder("fleetBiz")
                .where("fleetBiz.containerNo like :containerNo and fleetBiz.CKSNFile like :CKSNFile and fleetBiz.isActive = 1",
                    { "containerNo": "%" + fleetBiz.containerNo + "%", "CKSNFile": "%" + fleetBiz.CKSNFile + "%" })
                .getMany();
            response.body = result;
            response.status = Status.success;
            return await Promise.resolve(response);
        } catch (error) {
            response.body = [-1];
            response.status = Status.logic_error;
            return await Promise.resolve(response);
        }
    }

    async getFleetBizPartnerList(filter: FilterReportModel): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const result = await this.createQueryBuilder("fleetBizPartner")
                .leftJoinAndSelect("fleetBizPartner.container", "container")
                .leftJoinAndSelect("fleetBizPartner.status", "status")
                .leftJoinAndSelect("container.booking", "booking")
                .leftJoinAndSelect("booking.operation", "operation")
                .leftJoinAndSelect("booking.customer", "customer")
                .leftJoinAndSelect("booking.shipperExporterSeller", "shipperExporterSeller")
                .leftJoinAndSelect("booking.consignee", "consignee")
                .leftJoinAndSelect("booking.mode", "mode")
                .leftJoinAndSelect("container.bizpartner", "bizpartner")
                .leftJoinAndSelect("container.driver", "driver")
                .leftJoinAndSelect("container.containerStatus", "containerStatus")
                .leftJoinAndSelect("container.truck", "truck")
                .leftJoinAndSelect("container.multiDelivery", "multiDelivery")
                .orderBy("booking.ID", "DESC")
                .skip(filter.pageIndex)
                .take(filter.pageSize)

                .where("fleetBizPartner.isActive=1")
                .getManyAndCount()

            resBody.body = [{ data: result[0], total: result[1] }];
            resBody.status = Status.success;
            return await Promise.resolve(resBody);

        } catch (error) {
            console.log(error);
            resBody.status = Status.logic_error
            resBody.body = [error]
            return await Promise.resolve(resBody);
        }
    }

    getFleetBizPartnerByID(ID: number): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            return this.createQueryBuilder("fleetBizPartner")
                .leftJoinAndSelect("fleetBizPartner.container", "container")
                .leftJoinAndSelect("fleetBizPartner.status", "status")
                .leftJoinAndSelect("container.booking", "booking")
                .where("fleetBizPartner.ID = :ID", { ID: ID })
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
            console.log(error)
            resBody.status = Status.server_error
            resBody.body = [error]
            return Promise.resolve(resBody);
        }
    }

    async removeFleetBizPartnerByID(ID: number) {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            return await this.update({ ID: ID }, { isActive: 0 })
                .then(async res => {
                    resBody.body = ["Removed"]
                    resBody.status = Status.success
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

    async getFleetBizPartnerBySearch(filter: FilterReportModel) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const result = await this.createQueryBuilder("fleetBiz")
                .leftJoinAndSelect("fleetBiz.container", "container")
                .leftJoinAndSelect("fleetBiz.status", "status")
                .leftJoinAndSelect("container.booking", "booking")
                .leftJoinAndSelect("booking.operation", "operation")
                .leftJoinAndSelect("booking.customer", "customer")
                .leftJoinAndSelect("booking.shipperExporterSeller", "shipperExporterSeller")
                .leftJoinAndSelect("booking.consignee", "consignee")
                .leftJoinAndSelect("booking.mode", "mode")
                .leftJoinAndSelect("container.bizpartner", "bizpartner")
                .leftJoinAndSelect("container.driver", "driver")
                .leftJoinAndSelect("container.containerStatus", "containerStatus")
                .leftJoinAndSelect("container.truck", "truck")
                .leftJoinAndSelect("container.multiDelivery", "multiDelivery")
                .where("fleetBiz.isActive = 1")

                .andWhere("(REPLACE(lower(fleetBiz.plateNo),' ','') like :plateNo or fleetBiz.containerNo like :containerNo or fleetBiz.CKSNFile like :CKSNFile)",
                    {
                        "plateNo": '%' + filter.criterial.toLowerCase().replace(/\s+/g, "") + '%',
                        "containerNo": '%' + filter.criterial + '%', "CKSNFile": '%' + filter.criterial + '%'
                    })
                .getManyAndCount();

            resBody.body = [{ data: result[0], total: result[1] }];
            resBody.status = Status.success;
            return await Promise.resolve(resBody);

        } catch (error) {
            resBody.status = Status.server_error;
            resBody.body = [error];
            return await Promise.resolve(resBody);
        }
    }

    async getFleetBizPartnerByFilter(filter: FilterReportModel) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const query = this.createQueryBuilder("fleetBiz")
                .leftJoinAndSelect("fleetBiz.container", "container")
                .leftJoinAndSelect("fleetBiz.status", "status")
                .leftJoinAndSelect("container.booking", "booking")
                .leftJoinAndSelect("booking.operation", "operation")
                .leftJoinAndSelect("booking.customer", "customer")
                .leftJoinAndSelect("booking.shipperExporterSeller", "shipperExporterSeller")
                .leftJoinAndSelect("booking.consignee", "consignee")
                .leftJoinAndSelect("booking.mode", "mode")
                .leftJoinAndSelect("container.bizpartner", "bizpartner")
                .leftJoinAndSelect("container.driver", "driver")
                .leftJoinAndSelect("container.containerStatus", "containerStatus")
                .leftJoinAndSelect("container.truck", "truck")
                .leftJoinAndSelect("container.multiDelivery", "multiDelivery")
                .where("fleetBiz.isActive = 1");

            if (filter.fromDate) {
                query.andWhere("date(fleetBiz.createdDate) >= :fromDate", { fromDate: filter.fromDate });
            }

            if (filter.toDate) {
                query.andWhere("date(fleetBiz.createdDate) <= :toDate", { toDate: filter.toDate });
            }

            if (filter.statusID && filter.statusID > 0) {
                query.andWhere("fleetBiz.statusID = :statusID", { statusID: filter.statusID });
            }

            const result = await query.orderBy("fleetBiz.ID", "DESC").getManyAndCount();

            resBody.body = [{ data: result[0], total: result[1] }];
            resBody.status = Status.success;
            return await Promise.resolve(resBody);

        } catch (error) {
            resBody.status = Status.server_error;
            resBody.body = [error];
            return await Promise.resolve(resBody);
        }
    }

    async getContainerByID(containerID): Promise<any> {
        try {
            const x = await this.createQueryBuilder("container")
                .leftJoinAndSelect("container.truck", "truck")
                .leftJoinAndSelect("container.driver", "driver")
                .leftJoinAndSelect("container.bizpartner", "bizpartner")
                .leftJoinAndSelect("container.gwUnitType", "gwUnitType")
                .leftJoinAndSelect("container.booking", "booking")
                .leftJoinAndSelect("booking.border", "border")
                //.leftJoinAndSelect("container.multiDelivery", "multiDelivery")
                .where("container.ID=:containerID", { containerID: containerID })
                .getOne();
            let res: ResponseBody<any> = new ResponseBody();
            res.status = Status.success;
            res.body = [x];
            return await Promise.resolve(res);

        } catch (error) {
            let res: ResponseBody<any> = new ResponseBody()
            res.status = Status.server_error
            res.body = [error]
            return Promise.resolve(res)
        }
    }

    async getFleetContainerByServiceID(serviceID: number): Promise<any> {
        let res: ResponseBody<any> = new ResponseBody();
        try {
            const result = await this.createQueryBuilder("fleetBizPartner")
                .leftJoinAndSelect("fleetBizPartner.container", "container")
                .leftJoinAndSelect("fleetBizPartner.status", "status")
                .leftJoinAndSelect("container.booking", "booking")
                .leftJoinAndSelect("container.multiDelivery", "multiDelivery")
                .leftJoinAndSelect("container.bizpartner", "bizpartner")
                .leftJoinAndSelect("booking.consignee", "consignee")
                .leftJoinAndSelect("booking.mode", "mode")

                .where("fleetBizPartner.serviceID=:serviceID and fleetBizPartner.isActive = 1", { serviceID: serviceID })
                .getMany();

            res.status = Status.success;
            res.body = result;
            return await Promise.resolve(res);
        } catch (error) {
            console.log(error);
            res.status = Status.logic_error
            res.body = [error]
            return Promise.resolve(res)
        }
    }

    async onConfirmFleetContainer(fleetBizPartner: any): Promise<any> {
        let response = new ResponseBody<any>();
        try {
            fleetBizPartner.modifyDate = new Date();
            let resDStatus = await getCustomRepository(PreDefinedFieldRepository).getPreDefinedsByValue("fleetBizPartnerStatus", ("" + fleetBizPartner.status.trim()).toLowerCase());
            if (resDStatus.status == Status.success && resDStatus.body.length > 0 && resDStatus.body[0] != undefined) {
                fleetBizPartner.statusID = resDStatus.body[0].ID;
            }

            await this.update({ ID: fleetBizPartner.ID },
                {
                    plateNo: fleetBizPartner.plateNo,
                    driverTel: fleetBizPartner.driverTel,
                    modifyDate: fleetBizPartner.modifyDate,
                    statusID: fleetBizPartner.statusID
                });

            response.body = [fleetBizPartner];
            response.status = Status.success;
            return await Promise.resolve(response);

        } catch (error) {
            console.log(error);
            response.status = Status.server_error;
            response.body = [error.message];
            return Promise.resolve(response);
        }
    }

    async onRejectFleetContainer(fleetBizPartner: any): Promise<any> {
        let response = new ResponseBody<any>();
        try {
            fleetBizPartner.modifyDate = new Date();
            let resDStatus = await getCustomRepository(PreDefinedFieldRepository).getPreDefinedsByValue("fleetBizPartnerStatus", ("" + fleetBizPartner.status.trim()).toLowerCase());
            if (resDStatus.status == Status.success && resDStatus.body.length > 0 && resDStatus.body[0] != undefined) {
                fleetBizPartner.statusID = resDStatus.body[0].ID;
            }

            await this.update({ ID: fleetBizPartner.ID },
                {
                    modifyDate: fleetBizPartner.modifyDate,
                    statusID: fleetBizPartner.statusID
                });

            response.body = [fleetBizPartner];
            response.status = Status.success;
            return await Promise.resolve(response);

        } catch (error) {
            console.log(error);
            response.status = Status.server_error;
            response.body = [error.message];
            return Promise.resolve(response);
        }
    }

    async onRejectFleetPlan(fleetBizPartner: any): Promise<any> {
        let response = new ResponseBody<any>();
        try {
            let resOrder = await getCustomRepository(FleetOrderRepository).findOrderByMessageID(fleetBizPartner.chatID, fleetBizPartner.messageID);
            if (resOrder.status == Status.success && resOrder.body.length > 0 && resOrder.body[0] != undefined) {
                fleetBizPartner.serviceID = resOrder.body[0].order_id;
            }

            fleetBizPartner.modifyDate = new Date();
            let resDStatus = await getCustomRepository(PreDefinedFieldRepository).getPreDefinedsByValue("fleetBizPartnerStatus", ("" + fleetBizPartner.status.trim()).toLowerCase());
            if (resDStatus.status == Status.success && resDStatus.body.length > 0 && resDStatus.body[0] != undefined) {
                fleetBizPartner.statusID = resDStatus.body[0].ID;
            }

            await this.update({ serviceID: fleetBizPartner.serviceID },
                {
                    modifyDate: fleetBizPartner.modifyDate,
                    statusID: fleetBizPartner.statusID
                });

            response.body = [fleetBizPartner];
            response.status = Status.success;
            return await Promise.resolve(response);
        } catch (error) {
            console.log(error);
            response.status = Status.server_error;
            response.body = [error.message];
            return Promise.resolve(response);
        }
    }
}