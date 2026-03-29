import { EntityRepository, Repository, getCustomRepository, Brackets } from 'typeorm';
import { Container } from '../entity/container.entity';
import { ResponseBody } from './responseBody';
import { Status } from '../../controller/base.controller';
import { DateUtil } from '../../utilities';
import { MultiDeliveryRepository } from './multiDelivery.repository';
import { MultipleDelivery } from '../entity/multipleDelivery.entity';
import { TruckRepository } from './truck.repository';
import { BookingRepository } from './booking.repository';
import { PreDefinedFieldRepository } from './preDefined.repository';
import { BusinessPartnerRepository } from './business.repository';
import { NotificationRepository } from './notification.repository';
import { Notification } from '../entity/notification.entity';
import { Truck } from '../entity/truck.entity';

@EntityRepository(Container)
export class ContainerRepository extends Repository<Container> {

    async saveTheContainer(containers: Container) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            await this.save(containers);
            resBody.body = [Status.success];
            resBody.status = Status.success;
            return Promise.resolve(resBody);

        } catch (error) {
            console.log(error);
            resBody.status = Status.server_error;
            resBody.body = [error];
            return Promise.resolve(resBody);
        }
    }

    async saveContainer(containers: Container[]) {
        let res: ResponseBody<any> = new ResponseBody();
        try {
            for (var i = 0; i < containers.length; i++) {
                if (containers[i].pickUpDate != null) {
                    containers[i].pickUpDate = DateUtil.formatGMTDate(containers[i].pickUpDate);
                }

                if (containers[i].deliveryDate != null) {
                    containers[i].deliveryDate = DateUtil.formatGMTDate(containers[i].deliveryDate);
                }

                await this.save(containers[i]).then(async con => {
                    if (con.multiDelivery != undefined) {
                        containers[i].multiDelivery.forEach(async m => {
                            m.containerID = con.ID
                            await getCustomRepository(MultiDeliveryRepository).save(m)
                        })

                    }
                })
            }

            res.status = Status.success
            res.body = [Status.success]
            return Promise.resolve(res)
        } catch (error) {
            console.log(error)
            res.status = Status.server_error
            res.body = [error]
            return Promise.resolve(res)
        }
    }

    /**
     * 
     * @param containerID 
     * @description for update existing record
     */
    async removeContainerByID(containerID: number) {
        try {
            const x = await this.update({ ID: containerID }, { isActive: 0 });
            let res: ResponseBody<any> = new ResponseBody();
            res.status = Status.success;
            res.body = ["1"];
            return await Promise.resolve(res);
        } catch (error) {
            let res: ResponseBody<any> = new ResponseBody()
            res.status = Status.server_error
            res.body = [error]
            return Promise.resolve(res)
        }
    }

    /**
     * 
     * @param removeContainer 
     * @description remove container form DB
     */
    async removeContainer(containerID: number) {
        try {
            const x = await this.delete({ ID: containerID });
            let res: ResponseBody<any> = new ResponseBody();
            res.status = Status.success;
            res.body = ["1"];
            return await Promise.resolve(res);
        } catch (error) {
            let res: ResponseBody<any> = new ResponseBody()
            res.status = Status.server_error
            res.body = [error]
            return Promise.resolve(res)
        }
    }

    /**
    * @method getListBookings
    * @param pageIndex 
    * @param pageSize 
    * @param bookingStatusID
    */
    /**
     * @method getListContainers
     * @param filter - pagination and filter criteria
     */
    async getListContainers(filter: FilterReportModel): Promise<ResponseBody<any>> {
        const resBody = new ResponseBody<any>();
        try {
            const qb = this.createQueryBuilder('container')
                .innerJoinAndSelect('container.booking', 'booking')
                .leftJoinAndSelect('booking.operation', 'operation')
                .leftJoinAndSelect('container.multiDelivery', 'multiDelivery')
                .leftJoinAndSelect('booking.notifyParty', 'notifyParty')
                .leftJoinAndSelect('booking.broker', 'broker')
                .leftJoinAndSelect('booking.customer', 'customer')
                .leftJoinAndSelect('booking.shipperExporterSeller', 'shipperExporterSeller')
                .leftJoinAndSelect('booking.consignee', 'consignee')
                .leftJoinAndSelect('booking.mode', 'mode')
                .leftJoinAndSelect('booking.border', 'border')
                .leftJoinAndSelect('container.truck', 'truck')
                .leftJoinAndSelect('container.bizpartner', 'bizpartner')
                .leftJoinAndSelect('container.driver', 'driver')
                .leftJoinAndSelect('container.containerStatus', 'containerStatus')
                .leftJoinAndSelect('container.gwUnitType', 'gwUnitType')
                // deliveryDate IS NOT NULL is a business rule; pickUpDate IS NOT NULL is
                // redundant — the date-range condition below already excludes NULLs
                .where('container.deliveryDate IS NOT NULL')
                .andWhere('container.isActive = 1')
                .andWhere('booking.isActive = 1')
                .andWhere('container.truckHandle = 1')
                // Avoid DATE() wrapper so MySQL can use the index on pickUpDate
                .andWhere(
                    'container.pickUpDate >= :fromDate AND container.pickUpDate < DATE_ADD(:toDate, INTERVAL 1 DAY)',
                    { fromDate: filter.fromDate, toDate: filter.toDate }
                );

            // Conditional filters — avoids the `:param = 0` Brackets anti-pattern and
            // lets the query planner produce a leaner execution plan
            if (filter.containerStatusID) {
                qb.andWhere('container.containerStatusID = :containerStatusID',
                    { containerStatusID: filter.containerStatusID });
            }

            if (!filter.isViewAll) {
                qb.andWhere('booking.operationID = :userID', { userID: filter.userID });
            }

            if (filter.selectedPortIDs?.length) {
                qb.andWhere('booking.borderID IN (:...selectedPortIDs)',
                    { selectedPortIDs: filter.selectedPortIDs });
            }

            const [data, total] = await qb
                .orderBy('container.bookingID', 'DESC')
                .skip(filter.pageIndex)
                .take(filter.pageSize)
                .getManyAndCount();

            resBody.body = [{ data, total }];
            resBody.status = Status.success;
        } catch (err) {
            resBody.status = Status.server_error;
            resBody.body = [err.message];
        }
        return resBody;
    }


    /**
     * @method getContainerFiler
     * @description Filter containers with pagination support
     */
    async getContainerFiler(filter: FilterReportModel): Promise<ResponseBody<any>> {
        const resBody: ResponseBody<any> = new ResponseBody();
        try {
            const [data, total] = await this.createQueryBuilder('container')
                .innerJoinAndSelect('container.booking', 'booking')
                .leftJoinAndSelect('booking.operation', 'operation')
                .leftJoinAndSelect('container.multiDelivery', 'multiDelivery')
                .leftJoinAndSelect('booking.notifyParty', 'notifyParty')
                .leftJoinAndSelect('booking.broker', 'broker')
                .leftJoinAndSelect('booking.customer', 'customer')
                .leftJoinAndSelect('booking.shipperExporterSeller', 'shipperExporterSeller')
                .leftJoinAndSelect('booking.consignee', 'consignee')
                .leftJoinAndSelect('booking.mode', 'mode')
                .leftJoinAndSelect('container.truck', 'truck')
                .leftJoinAndSelect('container.bizpartner', 'bizpartner')
                .leftJoinAndSelect('container.driver', 'driver')
                .leftJoinAndSelect('container.containerStatus', 'containerStatus')
                .where('container.isActive = 1')
                .andWhere('booking.isActive = 1')
                .andWhere('DATE(container.pickUpDate) >= :fromDate AND DATE(container.pickUpDate) <= :toDate', filter)
                .andWhere(new Brackets(qb => qb
                    .where('container.containerStatusID = :containerStatusID', filter)
                    .orWhere(':containerStatusID = 0', filter)
                ))
                .andWhere(new Brackets(qb => qb
                    .where('container.bizPartnerID = :bizPartnerID', filter)
                    .orWhere(':bizPartnerID = 0', filter)
                ))
                .andWhere(new Brackets(qb => qb
                    .where('booking.brokerID = :brokerID', filter)
                    .orWhere(':brokerID = 0', filter)
                ))
                .andWhere(new Brackets(qb => qb
                    .where('booking.operationID = :userID AND :isViewAll = false', filter)
                    .orWhere(':isViewAll = true', filter)
                ))
                .orderBy('container.bookingID', 'DESC')
                .skip(filter.pageIndex)
                .take(filter.pageSize)
                .getManyAndCount();

            resBody.status = Status.success;
            resBody.body = [{ data, total }];
        } catch (error) {
            resBody.status = Status.server_error;
            resBody.body = [error.message];
        }
        return resBody;
    }

    /**
     * @@method getContainerByID
     */
    async getContainerByID(containerID): Promise<any> {
        try {
            const x = await this.createQueryBuilder("containers")
                .leftJoinAndSelect("containers.truck", "truck")
                .leftJoinAndSelect("containers.driver", "driver")
                .leftJoinAndSelect("containers.bizpartner", "bizpartner")
                .leftJoinAndSelect("containers.gwUnitType", "gwUnitType")
                .leftJoinAndSelect("containers.booking", "booking")
                .leftJoinAndSelect("booking.border", "border")
                .leftJoinAndSelect("booking.container", "container")
                .leftJoinAndSelect("booking.customer", "customer")
                .leftJoinAndSelect("booking.shipperExporterSeller", "shipperExporterSeller")
                .leftJoinAndSelect("booking.notifyParty", "notifyParty")
                .leftJoinAndSelect("booking.mode", "mode")
                .leftJoinAndSelect("booking.broker", "broker")
                .leftJoinAndSelect("containers.cost", "cost")
                .leftJoinAndSelect("containers.multiDelivery", "multiDelivery")
                .leftJoinAndSelect("containers.containerStatus", "containerStatus")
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

    /**
     * @@method getContainerByName
     */
    async getContainerByName(criterial: string): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        let limit = Number(process.env.container_limit_size);
        try {
            let bks = await getCustomRepository(BookingRepository).find({ CKSNFile: ("" + criterial).trim() });
            if (bks.length > 0 && bks.length == 1) {
                let bookingID = bks[0].ID;

                return this.createQueryBuilder("container")
                    .innerJoinAndSelect("container.booking", "booking")
                    .leftJoinAndSelect("booking.operation", "operation")
                    .leftJoinAndSelect("container.multiDelivery", "multiDelivery")
                    .leftJoinAndSelect("booking.notifyParty", "notifyParty")
                    .leftJoinAndSelect("booking.broker", "broker")
                    .leftJoinAndSelect("booking.customer", "customer")
                    .leftJoinAndSelect("booking.shipperExporterSeller", "shipperExporterSeller")
                    .leftJoinAndSelect("booking.consignee", "consignee")
                    .leftJoinAndSelect("booking.mode", "mode")
                    .leftJoinAndSelect("container.truck", "truck")
                    .leftJoinAndSelect("container.bizpartner", "bizpartner")
                    .leftJoinAndSelect("container.driver", "driver")
                    .leftJoinAndSelect("container.containerStatus", "containerStatus")
                    .leftJoinAndSelect("container.gwUnitType", "gwUnitType")
                    .take(limit)

                    .where("container.bookingID=:bookingID and container.isActive=1", { bookingID: bookingID })
                    .getMany()
                    .then(res => {
                        resBody.body = res;
                        resBody.status = Status.success;
                        return Promise.resolve(resBody);
                    })
                    .catch(error => {
                        resBody.status = Status.server_error;
                        resBody.body = [error.message];
                        return Promise.resolve(resBody);
                    })

            } else {
                return this.createQueryBuilder("container")
                    .innerJoinAndSelect("container.booking", "booking")
                    .leftJoinAndSelect("booking.operation", "operation")
                    .leftJoinAndSelect("container.multiDelivery", "multiDelivery")
                    .leftJoinAndSelect("booking.notifyParty", "notifyParty")
                    .leftJoinAndSelect("booking.broker", "broker")
                    .leftJoinAndSelect("booking.customer", "customer")
                    .leftJoinAndSelect("booking.shipperExporterSeller", "shipperExporterSeller")
                    .leftJoinAndSelect("booking.consignee", "consignee")
                    .leftJoinAndSelect("booking.mode", "mode")
                    .leftJoinAndSelect("container.truck", "truck")
                    .leftJoinAndSelect("container.bizpartner", "bizpartner")
                    .leftJoinAndSelect("container.driver", "driver")
                    .leftJoinAndSelect("container.containerStatus", "containerStatus")
                    .leftJoinAndSelect("container.gwUnitType", "gwUnitType")
                    .take(limit)

                    // .where("container.containerNo like :containerName and container.isActive=1", { containerName: '%' + criterial + '%' })
                    .where("REPLACE(lower(containerNo),' ','') like :containerName and customer.isActive = 1", {
                        containerName: '%' + criterial.toLowerCase().replace(/\s+/g, "") + '%'
                    })

                    .getMany()
                    .then(res => {
                        resBody.body = res;
                        resBody.status = Status.success;
                        return Promise.resolve(resBody);
                    })
                    .catch(error => {
                        resBody.status = Status.server_error;
                        resBody.body = [error.message];
                        return Promise.resolve(resBody);
                    })
            }

        } catch (error) {
            resBody.status = Status.server_error;
            resBody.body = [error];
            return Promise.resolve(resBody);
        }
    }

    async saveDataImport(data: any, type: any) {
        let truckCheck: boolean = true;
        let bizCheck: boolean = true;
        let res: ResponseBody<any> = new ResponseBody();
        try {
            // find booking file
            let bks = await getCustomRepository(BookingRepository).find({ CKSNFile: ("" + data.FILE_NO).trim() });
            if (bks.length > 0 && bks.length == 1) {
                let bk = bks[0];

                // save container
                await getCustomRepository(BookingRepository).save(bk);
                /// check container 
                let containers = await this.find({ containerNo: ("" + data.CONTAINER_NO).trim(), bookingID: bk.ID });

                if (containers.length == 1) {
                    // let container = containers.length==0?new Container(): containers[0];
                    let container = containers[0];
                    container.bookingID = bk.ID;

                    // Import Empty Return 
                    if (type == 2) {
                        if (data.EMPTY_RETURN_DATE) {
                            container.emptyReturn = DateUtil.formatGMTDate(data.EMPTY_RETURN_DATE);
                        }

                        if (data.EMPTY_NOTIFY_AGENT) {
                            container.emptyNotifyAgent = DateUtil.formatGMTDate(data.EMPTY_NOTIFY_AGENT);
                        }

                        if (data.AGENT_PICKUP_EMPTY) {
                            container.agentPickUpEmpty = DateUtil.formatGMTDate(data.AGENT_PICKUP_EMPTY);
                        }

                        if (data.DELIVERY_STATUS) {
                            let resDStatus = await getCustomRepository(PreDefinedFieldRepository).getPreDefinedsByValue("containerStatus", ("" + data.DELIVERY_STATUS).toLowerCase());
                            if (resDStatus.status == Status.success && resDStatus.body.length > 0) { container.containerStatusID = resDStatus.body[0].ID; }
                        }

                        container.extraDeliveryFee = "" + data.EXTRA_CHARGE;

                        // Import Plate No
                    } else if (type == 1) {
                        // find truck info
                        if (data.PLATE_NO) {
                            let truck = await getCustomRepository(TruckRepository).getTruckByPlateNo(data.PLATE_NO);
                            if (truck.status == Status.success && truck.body.length > 0 && truck.body[0] != undefined) {
                                container.truckID = truck.body[0].ID;
                            } else {
                                // add new truck
                                truckCheck = false;
                                let truck = new Truck();
                                truck.plateNo = data.PLATE_NO?.trim();
                                let truckRes = await getCustomRepository(TruckRepository).saveTruck(truck);
                                if (truckRes.status == Status.success) {
                                    container.truckID = truckRes.body[0].ID;
                                    truckCheck = true;
                                }
                                console.log("New Truck:", truckRes);
                            }
                        }

                        if (data.BIZ_PARTNER) {
                            let bizpartner = await getCustomRepository(BusinessPartnerRepository).getBizPartnerByName(data.BIZ_PARTNER);
                            if (bizpartner.status == Status.success && bizpartner.body.length > 0 && bizpartner.body[0] != undefined) {
                                container.bizPartnerID = bizpartner.body[0].ID;
                            } else {
                                bizCheck = false;
                            }
                        }

                        if (data.DRIVER_TEL) {
                            container.driverTel = data.DRIVER_TEL;
                        }

                        if (data.DRIVER_NAME) {
                            container.driverName = data.DRIVER_NAME;
                        }

                        // container status
                        if (data.DELIVERY_STATUS) {
                            let resDStatus = await getCustomRepository(PreDefinedFieldRepository).getPreDefinedsByValue("containerStatus", ("" + data.DELIVERY_STATUS.trim()).toLowerCase());
                            if (resDStatus.status == Status.success && resDStatus.body.length > 0 && resDStatus.body[0] != undefined) {
                                container.containerStatusID = resDStatus.body[0].ID;
                            }
                        }

                        if (data.MODIFY_DATE) {
                            container.modify_date = data.MODIFY_DATE;
                        }

                        if (data.MODIFY_BY) {
                            container.modify_by = data.MODIFY_BY;
                        }
                    }

                    //check container is existing
                    if (truckCheck && bizCheck) {
                        await this.save(container).then(async x => {
                            res.status = Status.success;
                            res.body = [Status.success];
                            if (container.containerStatusID == Status.containerStatus_Done) {
                                let conCheckRes = await this.isContainerComplete(bk.ID);
                                if (conCheckRes.status == Status.success) {
                                    let conCheck = conCheckRes.body[0];
                                    if (conCheck) {
                                        await getCustomRepository(BookingRepository).updateBookingStatus(bk.ID, Status.bookingStatusID_Done);
                                    }
                                }
                            }
                        })

                    } else if (!truckCheck && !bizCheck) {
                        res.status = Status.logic_error
                        res.body = ["Truck and Biz Partner is not Existing"]

                    } else if (truckCheck == false) {
                        res.status = Status.logic_error
                        res.body = ["Truck is not Existing"]

                    } else if (bizCheck == false) {
                        res.status = Status.logic_error
                        res.body = ["Biz Partner is not existing"]
                    }

                } else if (containers.length > 1) {
                    res.status = Status.logic_error
                    res.body = ["Container is duplicate(កុងតាន័រឈ្មោះជាន់គ្នា)"]

                } else {
                    res.status = Status.logic_error
                    res.body = ["Container is not existing(រកមិនឃើញកុងតាន័រ)"]
                }
            }
            else {
                res.status = Status.logic_error
                res.body = ["Booking is not existing(រកមិនឃើញ CKSNFile)"]
            }

            return Promise.resolve(res)

        } catch (error) {
            console.log(error)
            res.status = Status.server_error;
            res.body = [error];
            return Promise.resolve(res);
        }
    }

    // check container is status done
    async isContainerComplete(bookingID: number) {
        let res: ResponseBody<any> = new ResponseBody()
        try {
            return await this.createQueryBuilder("container")
                .select("container.ID")
                .where("container.bookingID = :bookingID and container.containerStatusID<>93", { bookingID: bookingID })
                .getCount().then(qb => {
                    res.status = Status.success
                    res.body = [qb > 0 ? false : true];
                    return Promise.resolve(res)
                }).catch(error => {
                    res.status = Status.logic_error
                    res.body = [error]
                    return Promise.resolve(res)
                });

        } catch (error) {
            res.status = Status.server_error
            res.body = [error]
            return Promise.resolve(res)
        }
    }

    /**
    * @@method getMultiDropByContainers
    */
    async getMultiDropByContainers(containerID, isActive) {

        try {
            return await getCustomRepository(MultiDeliveryRepository)
                .find({ "containerID": containerID, "isActive": isActive })
                //  .where("container.containerStatusID=:containerStatusID",{containerStatusID:containerStatusID})
                .then(
                    x => {
                        let res: ResponseBody<any> = new ResponseBody()
                        res.status = Status.success
                        res.body = x
                        return Promise.resolve(res)
                    }
                )
        } catch (error) {
            let res: ResponseBody<any> = new ResponseBody()
            res.status = Status.server_error
            res.body = [error.message]
            return Promise.resolve(res)
        }
    }

    /**
    * @@method saveMultiDelivery
    */
    async saveMultiDelivery(mults: MultipleDelivery[]) {
        try {
            return await getCustomRepository(MultiDeliveryRepository)
                .save(mults)
                .then(
                    x => {
                        let res: ResponseBody<any> = new ResponseBody()
                        res.status = Status.success
                        res.body = x
                        return Promise.resolve(res)
                    }
                )
        } catch (error) {
            let res: ResponseBody<any> = new ResponseBody()
            res.status = Status.server_error
            res.body = [error.message]
            return Promise.resolve(res)
        }
    }

    async updateContainerStatus(bookingID, statusID) {
        let res: ResponseBody<any> = new ResponseBody()

        try {
            if (statusID == Status.bookingStatusID_Done) {
                try {
                    const x = await this.update({ bookingID: bookingID }, { containerStatusID: Number(Status.containerStatus_Done) });
                    res.status = Status.success;
                    res.body = ["Success"];
                    return await Promise.resolve(res);
                } catch (err) {
                    res.status = Status.logic_error;
                    res.body = [err.message];
                    return await Promise.resolve(res);
                }
            }
        } catch (error) {
            res.status = Status.server_error
            res.body = [error]
            return Promise.resolve(res)
        }
    }

    //Export Container
    async getExportContainer(filter: FilterReportModel) {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            try {
                const x = await this.query("CALL sp_getExportContainer('" +
                    filter.fromDate + "', '"
                    + filter.toDate + "','"
                    + filter.userID + "','"
                    + filter.containerStatusID + "','"
                    + filter.bizPartnerID + "','"
                    + filter.selectionDate + "','"
                    + filter.brokerID
                    + "');");
                resBody.body = x[0];
                resBody.status = Status.success;
                return await Promise.resolve(resBody);
            } catch (err) {
                let rr: ResponseBody<any> = new ResponseBody();
                rr.body = [err];
                rr.status = Status.logic_error;
                return await Promise.resolve(rr);
            }

        } catch (error) {
            console.log(error)
            resBody.status = Status.server_error
            resBody.body = [error]
            return Promise.resolve(resBody);
        }
    }

    async onUpdateStatusContainer(container: Container) {
        let res: ResponseBody<any> = new ResponseBody();
        try {
            await this.update({ ID: container.ID },
                {
                    containerStatusID: container.containerStatusID,
                    modify_by: container.modify_by,
                    modify_date: container.modify_date,
                    isActive: container.isActive
                });

            // save notification
            let notification = new Notification();
            notification.module = "container";
            notification.referenceID = container.ID;
            notification.userID = container.booking?.operationID;
            notification.message = `Container : ${container.containerNo} is on ${container.containerStatus.value}.`;

            await getCustomRepository(NotificationRepository).onSaveNotificationByUser(notification);

            // if status reject save only file owner
            // if (container.containerStatusID == Status.containerStatus_Reject) {
            // await getCustomRepository(NotificationRepository).onSaveNotificationByUser(notification);
            // } else {
            //     await getCustomRepository(NotificationRepository).onSaveNotification(notification);
            // }

            res.status = Status.success;
            res.body = [Status.success];
            return await Promise.resolve(res);
        } catch (err) {
            res.status = Status.logic_error;
            res.body = [err.message];
            return await Promise.resolve(res);
        }
    }

    async getBookingNotification(filter: FilterReportModel): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const res = await this.createQueryBuilder("container")
                .select([
                    "container.pickUpDate",
                    "container.deliveryDate",
                    "container.ID", // add more container fields if needed
                    "booking.ID",
                    "booking.CKSNFile",
                    "booking.operationID",
                    "operation.ID",
                    "operation.firstName",
                    "operation.lastName"
                ])
                .innerJoin("container.booking", "booking")
                .leftJoin("booking.operation", "operation")

                .where("((container.pickUpDate is not null and container.deliveryDate is not null) and container.isActive = 1 and booking.operationID = :operationID and :isViewAll = false)",
                    { "operationID": filter.operationID, "isViewAll": filter.isViewAll })
                .orWhere("((container.pickUpDate is not null and container.deliveryDate is not null) and container.isActive = 1 and :isViewAll=true)",
                    { "isViewAll": filter.isViewAll })
                .getMany();
            resBody.body = res;
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }

    async getContainerByStatusFilter(filter: FilterReportModel) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const statusID = filter.selectedStatuses;
            const results = await this.createQueryBuilder("container")
                .innerJoinAndSelect("container.booking", "booking")
                .leftJoinAndSelect("booking.operation", "operation")
                .leftJoinAndSelect("container.multiDelivery", "multiDelivery")
                .leftJoinAndSelect("booking.notifyParty", "notifyParty")
                .leftJoinAndSelect("booking.broker", "broker")
                .leftJoinAndSelect("booking.customer", "customer")
                .leftJoinAndSelect("booking.shipperExporterSeller", "shipperExporterSeller")
                .leftJoinAndSelect("booking.consignee", "consignee")
                .leftJoinAndSelect("booking.mode", "mode")
                .leftJoinAndSelect("booking.border", "border")
                .leftJoinAndSelect("container.truck", "truck")
                .leftJoinAndSelect("container.bizpartner", "bizpartner")
                .leftJoinAndSelect("container.driver", "driver")
                .leftJoinAndSelect("container.containerStatus", "containerStatus")

                .orderBy("booking.ID", "DESC")
                .skip(filter.pageIndex)
                .take(filter.pageSize)

                .where('(container.containerStatusID IN (:...statusID) and (container.pickUpDate is not null and container.deliveryDate is not null) and container.isActive=1 and booking.isActive=1 and (date(container.pickUpDate) >= :fromDate and date(container.pickUpDate) <= :toDate) and booking.operationID = :userID and :isViewAll = false)',
                    { statusID, "fromDate": filter.fromDate, "toDate": filter.toDate, "userID": filter.userID, "isViewAll": filter.isViewAll })

                .orWhere("(container.containerStatusID IN (:...statusID) and (container.pickUpDate is not null and container.deliveryDate is not null) and container.isActive=1 and booking.isActive=1 and (date(container.pickUpDate) >= :fromDate and date(container.pickUpDate) <= :toDate) and :isViewAll=true)",
                    { statusID, "fromDate": filter.fromDate, "toDate": filter.toDate, "isViewAll": filter.isViewAll })

                .getMany();

            resBody.body = results;
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (error) {
            resBody.status = Status.server_error;
            resBody.body = [error];
            return Promise.resolve(resBody);
        }
    }

    async onAssignBizPartner(container: Container) {
        let res: ResponseBody<any> = new ResponseBody();
        try {
            await this.update({ ID: container.ID },
                {
                    modify_by: container.modify_by,
                    modify_date: container.modify_date,
                    bizPartnerID: container.bizPartnerID
                });
            res.status = Status.success;
            res.body = [Status.success];
            return await Promise.resolve(res);
        } catch (err) {
            res.status = Status.logic_error;
            res.body = [err.message];
            return await Promise.resolve(res);
        }
    }

    async onUpdateContainerBizPartner(container: Container) {
        let res: ResponseBody<any> = new ResponseBody();
        try {
            await this.update({ ID: container.ID },
                {
                    modify_by: container.modify_by,
                    modify_date: container.modify_date,
                    truckID: container.truckID,
                    driverTel: container.driverTel,
                    driverName: container.driverName,
                    containerStatusID: container.containerStatusID
                });
            res.status = Status.success;
            res.body = [Status.success];
            return await Promise.resolve(res);
        } catch (err) {
            res.status = Status.logic_error;
            res.body = [err.message];
            return await Promise.resolve(res);
        }
    }
}