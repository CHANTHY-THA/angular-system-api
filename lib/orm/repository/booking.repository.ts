import { EntityRepository, Repository, getCustomRepository } from 'typeorm';
import { Booking } from '../entity/booking.entity';
import { ResponseBody } from '../../orm/repository/responseBody';
import { Status } from '../../controller/base.controller';
import { ContainerRepository } from './container.repository';
import { BookingCodeRepository } from './booking.code.repository';
import { SubCustomerRepository } from './sub.customer.repository';

@EntityRepository(Booking)
export class BookingRepository extends Repository<Booking> {

    // async  saveBooking(booking:Booking)  {
    //     let resBody : ResponseBody<any> = new ResponseBody()
    //         try {
    //             let container = booking.container
    //              await getCustomRepository(ContainerRepository).saveContainer(container)
    //              booking.container = container
    //                   return await  this.save(booking).then(async res=>{
    //                       if(this.hasNumber(booking.CKSNFile)==false)
    //                       {
    //                             await  getCustomRepository(BookingCodeRepository).findOne({fileTypeID:booking.fileTypeID}).then(async res=>{
    //                                       //    let valueOriginal =  parseInt(res.value.toString())
    //                                       console.log(res)
    //                                           let number = Number(res.value.toString()) + 1
    //                                           let year = new Date().getFullYear().toString();
    //                                               booking.CKSNFile = booking.CKSNFile +  year.substring(2,4)+"-";
    //                                         let newID = res.value.toString().substring(0,res.value.toString().length-number.toString().length) + number
    //                                               booking.CKSNFile = booking.CKSNFile + newID
    //                                               res.value = newID
    //                                          await  this.save(booking).then(async bcode=>{
    //                                             await  getCustomRepository(BookingCodeRepository).save(res)
    //                                          })
    //                                 })
    //                      }

    //                      resBody.body = [res.ID]
    //                      resBody.status = Status.success
    //                      return Promise.resolve(resBody)
    //                  })
    //                  .catch(error=>{
    //                      resBody.body = [error.message]
    //                      resBody.status = Status.logic_error
    //                      return Promise.resolve(resBody)
    //                  })
    //               } catch (error) {
    //                  resBody.body = [error.message]
    //                  resBody.status = Status.server_error
    //                  return Promise.resolve(resBody)
    //              }
    // }

    async saveBooking(booking: Booking) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            let container = booking.container;
            let subCustomer = booking.subCustomer;

            await getCustomRepository(ContainerRepository).saveContainer(container);
            await getCustomRepository(SubCustomerRepository).saveSubCustomer(subCustomer);
            booking.container = container;
            if (this.hasNumber(booking.CKSNFile) == false) {
                return await getCustomRepository(BookingCodeRepository).findOne({ fileTypeID: booking.fileType.typeCode, isActive: 1 }).then(async res => {
                    let number = Number(res.value.toString()) + 1;
                    let year = new Date().getFullYear().toString();
                    booking.CKSNFile = booking.CKSNFile + year.substring(2, 4) + "-";
                    let newID = res.value.toString().substring(0, res.value.toString().length - number.toString().length) + number;
                    booking.CKSNFile = booking.CKSNFile + newID;
                    res.value = newID;

                    return await this.save(booking).then(async result => {
                        await getCustomRepository(BookingCodeRepository).save(res);
                        resBody.body = [result];
                        resBody.status = Status.success;
                        return Promise.resolve(resBody);
                    }).catch(error => {
                        resBody.body = [error.message]
                        resBody.status = Status.logic_error
                        return Promise.resolve(resBody)
                    })
                })

            } else {
                return await this.save(booking).then(async res => {
                    resBody.body = [res];
                    resBody.status = Status.success;
                    return Promise.resolve(resBody);
                }).catch(error => {
                    resBody.body = [error.message]
                    resBody.status = Status.logic_error
                    return Promise.resolve(resBody)
                })
            }
        } catch (error) {
            resBody.body = [error.message]
            resBody.status = Status.server_error
            return Promise.resolve(resBody)
        }
    }

    /**
     * 
     * @param booking 
     */
    async removeBooking(bookingID: number) {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            return await this.update({ ID: bookingID }, { isActive: 0 }).then(async res => {
                resBody.body = [1]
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

    /**
       * @@method updateBookingStatus
       */
    async updateBookingStatus(bookingID, statusID): Promise<any> {
        let res: ResponseBody<any> = new ResponseBody()

        try {
            await getCustomRepository(ContainerRepository).updateContainerStatus(bookingID, statusID)
            return this.update({ ID: bookingID }, { bookingStatusID: statusID })
                .then(
                    x => {
                        res.status = Status.success
                        res.body = ["Success"]
                        return Promise.resolve(res)
                    }
                ).catch(err => {
                    res.status = Status.logic_error
                    res.body = [err.message]
                    return Promise.resolve(res)
                })
        } catch (error) {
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
    async getListBookings(filter: FilterReportModel): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        let statusPendingID = Status.bookingStatusID_Pending
        try {
            const groupDepartment = filter.departmentList;
            const result = await this.createQueryBuilder("booking")
                .innerJoinAndSelect("booking.operation", "operation")
                .leftJoinAndSelect("booking.customer", "customer")
                .leftJoinAndSelect("booking.consignee", "consignee")
                .leftJoinAndSelect("booking.shipperExporterSeller", "shipperExporterSeller")
                .leftJoinAndSelect("booking.businessPartner", "businessPartner")
                .leftJoinAndSelect("booking.bookingStatus", "bookingStatus")
                .leftJoinAndSelect("booking.container", "container")
                .leftJoinAndSelect("booking.broker", "broker")
                .leftJoinAndSelect("booking.broker2", "broker2")
                .leftJoinAndSelect("operation.group", "group")
                .leftJoinAndSelect("group.department", "department")

                .orderBy("booking.ID", "DESC")
                .skip(filter.pageIndex)
                .take(filter.pageSize)

                .where("((booking.bookingStatusID = :bookingStatusID or booking.bookingStatusID = :statusPendingID) and booking.isActive = 1 and (booking.operationID = :operationID))",
                    { "bookingStatusID": filter.bookingStatusID, "statusPendingID": statusPendingID, "operationID": filter.operationID, "isViewAll": filter.isViewAll })
                .orWhere("(0 = :bookingStatusID and booking.isActive = 1 and (booking.operationID = :operationID and :isViewAll=false))",
                    { "bookingStatusID": filter.bookingStatusID, "operationID": filter.operationID, "isViewAll": filter.isViewAll })

                // view all user
                .orWhere("(:bookingStatusID=0 and booking.isActive = 1 and :isViewAll=true)",
                    { "bookingStatusID": filter.bookingStatusID, "isViewAll": filter.isViewAll })
                .orWhere("((booking.bookingStatusID = :bookingStatusID or booking.bookingStatusID = :statusPendingID) and booking.isActive = 1 and :isViewAll=true)",
                    { "bookingStatusID": filter.bookingStatusID, "statusPendingID": statusPendingID, "isViewAll": filter.isViewAll })

                // get booking by department
                .orWhere("(:bookingStatusID=0 and booking.isActive = 1 and department.ID = :departmentID and :isDepartment=true)",
                    { "bookingStatusID": filter.bookingStatusID, "departmentID": filter.departmentID, "isDepartment": filter.isDepartment })
                .orWhere("((booking.bookingStatusID = :bookingStatusID or booking.bookingStatusID = :statusPendingID) and booking.isActive = 1 and department.ID = :departmentID and :isDepartment=true)",
                    { "bookingStatusID": filter.bookingStatusID, "statusPendingID": statusPendingID, "departmentID": filter.departmentID, "isDepartment": filter.isDepartment })

                // view by group department
                .orWhere("(:bookingStatusID=0 and booking.isActive = 1 and department.ID IN (:...groupDepartment) and :isDepartment=true)",
                    { "bookingStatusID": filter.bookingStatusID, groupDepartment, "isDepartment": filter.isDepartment })
                .orWhere("((booking.bookingStatusID = :bookingStatusID or booking.bookingStatusID = :statusPendingID) and booking.isActive = 1 and department.ID IN (:...groupDepartment) and :isDepartment=true)",
                    { "bookingStatusID": filter.bookingStatusID, "statusPendingID": statusPendingID, groupDepartment, "isDepartment": filter.isDepartment })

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

    /**
  * @method getBookingListDetail
  * @param pageIndex 
  * @param pageSize 
  * @param bookingStatusID
  */
    async getBookingListDetail(filter: FilterReportModel): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const groupDepartment = filter.departmentList;
            const result = await this.createQueryBuilder("booking")
                .innerJoinAndSelect("booking.operation", "operation")
                .leftJoinAndSelect("booking.customer", "customer")
                .leftJoinAndSelect("booking.consignee", "consignee")
                .leftJoinAndSelect("booking.shipperExporterSeller", "shipperExporterSeller")
                .leftJoinAndSelect("booking.businessPartner", "businessPartner")
                .leftJoinAndSelect("booking.bookingStatus", "bookingStatus")
                .leftJoinAndSelect("booking.container", "container")
                .leftJoinAndSelect("booking.broker", "broker")
                .leftJoinAndSelect("booking.broker2", "broker2")
                .leftJoinAndSelect("operation.group", "group")
                .leftJoinAndSelect("group.department", "department")

                .orderBy("booking.createDate", "DESC")
                .skip(filter.pageIndex)
                .take(filter.pageSize)

                .where("(booking.bookingStatusID = :bookingStatusID and booking.isActive = 1 and (date(booking.createDate) >= :fromDate and date(booking.createDate) <= :toDate) and (booking.operationID = :operationID))",
                    { "bookingStatusID": filter.bookingStatusID, "fromDate": filter.fromDate, "toDate": filter.toDate, "operationID": filter.operationID, "isViewAll": filter.isViewAll })
                .orWhere("(0 = :bookingStatusID and booking.isActive = 1 and (date(booking.createDate) >= :fromDate and date(booking.createDate) <= :toDate) and (booking.operationID = :operationID and :isViewAll=false))",
                    { "bookingStatusID": filter.bookingStatusID, "fromDate": filter.fromDate, "toDate": filter.toDate, "operationID": filter.operationID, "isViewAll": filter.isViewAll })

                // view all user
                .orWhere("(:bookingStatusID=0 and booking.isActive = 1 and (date(booking.createDate) >= :fromDate and date(booking.createDate) <= :toDate) and :isViewAll=true)",
                    { "bookingStatusID": filter.bookingStatusID, "fromDate": filter.fromDate, "toDate": filter.toDate, "isViewAll": filter.isViewAll })
                .orWhere("(booking.bookingStatusID = :bookingStatusID and booking.isActive = 1 and (date(booking.createDate) >= :fromDate and date(booking.createDate) <= :toDate) and :isViewAll=true)",
                    { "bookingStatusID": filter.bookingStatusID, "fromDate": filter.fromDate, "toDate": filter.toDate, "isViewAll": filter.isViewAll })

                // view by department
                .orWhere("(:bookingStatusID=0 and booking.isActive = 1 and (date(booking.createDate) >= :fromDate and date(booking.createDate) <= :toDate) and department.ID = :departmentID and :isDepartment=true)",
                    { "bookingStatusID": filter.bookingStatusID, "fromDate": filter.fromDate, "toDate": filter.toDate, "departmentID": filter.departmentID, "isDepartment": filter.isDepartment })
                .orWhere("(booking.bookingStatusID = :bookingStatusID and booking.isActive = 1 and (date(booking.createDate) >= :fromDate and date(booking.createDate) <= :toDate) and department.ID = :departmentID and :isDepartment=true)",
                    { "bookingStatusID": filter.bookingStatusID, "fromDate": filter.fromDate, "toDate": filter.toDate, "departmentID": filter.departmentID, "isDepartment": filter.isDepartment })

                // view by group department
                .orWhere("(:bookingStatusID=0 and booking.isActive = 1 and (date(booking.createDate) >= :fromDate and date(booking.createDate) <= :toDate) and department.ID IN (:...groupDepartment) and :isDepartment=true)",
                    { "bookingStatusID": filter.bookingStatusID, "fromDate": filter.fromDate, "toDate": filter.toDate, groupDepartment, "isDepartment": filter.isDepartment })
                .orWhere("(booking.bookingStatusID = :bookingStatusID and booking.isActive = 1 and (date(booking.createDate) >= :fromDate and date(booking.createDate) <= :toDate) and department.ID IN (:...groupDepartment) and :isDepartment=true)",
                    { "bookingStatusID": filter.bookingStatusID, "fromDate": filter.fromDate, "toDate": filter.toDate, groupDepartment, "isDepartment": filter.isDepartment })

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

    /**
  * @method getNotBillingListDetail
  * @param pageIndex 
  * @param pageSize 
  * @param bookingStatusID
  */
    async getNotBillingListDetail(bookingStatusID: any, pageIndex: number, pageSize: number, operationID: any, departmentID: any, isDepartment: any, isViewAll: any, fromDate: any, toDate: any): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            try {
                const x = await this.createQueryBuilder("booking")
                    .innerJoinAndSelect("booking.operation", "operation")
                    .leftJoinAndSelect("booking.customer", "customer")
                    .leftJoinAndSelect("booking.consignee", "consignee")
                    .leftJoinAndSelect("booking.shipperExporterSeller", "shipperExporterSeller")
                    .leftJoinAndSelect("booking.businessPartner", "businessPartner")
                    .leftJoinAndSelect("booking.bookingStatus", "bookingStatus")
                    .leftJoinAndSelect("booking.container", "container")
                    .leftJoinAndSelect("booking.broker", "broker")
                    .leftJoinAndSelect("booking.billing", "billing")
                    .leftJoinAndSelect("operation.group", "group")
                    .leftJoinAndSelect("group.department", "department")

                    .orderBy("booking.createDate", "DESC")
                    .skip(pageIndex)
                    .take(pageSize)

                    // normal user
                    .where("(booking.bookingStatusID != :bookingStatusID and billing.bookingID IS NULL and booking.isActive = 1 and (date(booking.createDate) >= :fromDate and date(booking.createDate) <= :toDate) and (booking.operationID = :operationID))",
                        { "bookingStatusID": bookingStatusID, "fromDate": fromDate, "toDate": toDate, "operationID": operationID, "isViewAll": isViewAll })
                    // team leader or admin
                    .orWhere("(booking.bookingStatusID != :bookingStatusID and billing.bookingID IS NULL and booking.isActive = 1 and (date(booking.createDate) >= :fromDate and date(booking.createDate) <= :toDate) and :isViewAll=true)",
                        { "bookingStatusID": bookingStatusID, "fromDate": fromDate, "toDate": toDate, "isViewAll": isViewAll })
                    // view by department
                    .orWhere("(booking.bookingStatusID != :bookingStatusID and billing.bookingID IS NULL and booking.isActive = 1 and (date(booking.createDate) >= :fromDate and date(booking.createDate) <= :toDate) and department.ID = :departmentID and :isDepartment=true)",
                        { "bookingStatusID": bookingStatusID, "fromDate": fromDate, "toDate": toDate, "departmentID": departmentID, "isDepartment": isDepartment })

                    .getMany();
                resBody.body = x;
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

    /**
  * @@method getCountNotBillingDetail
  */
    async getCountNotBillingDetail(bookingStatusID: any, operationID: any, departmentID: any, isDepartment: any, isViewAll: any, fromDate: any, toDate: any): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const x = await this.createQueryBuilder("booking")
                .innerJoinAndSelect("booking.operation", "operation")
                .leftJoinAndSelect("booking.billing", "billing")
                .leftJoinAndSelect("operation.group", "group")
                .leftJoinAndSelect("group.department", "department")

                // normal user
                .where("(booking.bookingStatusID != :bookingStatusID and billing.bookingID IS NULL and booking.isActive = 1 and (date(booking.createDate) >= :fromDate and date(booking.createDate) <= :toDate) and (booking.operationID = :operationID))",
                    { "bookingStatusID": bookingStatusID, "fromDate": fromDate, "toDate": toDate, "operationID": operationID, "isViewAll": isViewAll })
                // team leader or admin
                .orWhere("(booking.bookingStatusID != :bookingStatusID and billing.bookingID IS NULL and booking.isActive = 1 and (date(booking.createDate) >= :fromDate and date(booking.createDate) <= :toDate) and :isViewAll=true)",
                    { "bookingStatusID": bookingStatusID, "fromDate": fromDate, "toDate": toDate, "isViewAll": isViewAll })
                // view by department
                .orWhere("(booking.bookingStatusID != :bookingStatusID and billing.bookingID IS NULL and booking.isActive = 1 and (date(booking.createDate) >= :fromDate and date(booking.createDate) <= :toDate) and department.ID = :departmentID and :isDepartment=true)",
                    { "bookingStatusID": bookingStatusID, "fromDate": fromDate, "toDate": toDate, "departmentID": departmentID, "isDepartment": isDepartment })

                .getCount();
            resBody.status = Status.success;
            resBody.body = [x];
            return await Promise.resolve(resBody);
        } catch (error) {
            resBody.status = Status.server_error
            resBody.body = [error]
            return Promise.resolve(resBody)
        }
    }

    /**
    * @@method getCountBookings
    */
    async getCountBookings(filter: FilterReportModel): Promise<any> {
        let statusPendingID = Status.bookingStatusID_Pending;
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const groupDepartment = filter.departmentList;
            const result = await this.createQueryBuilder("booking")
                .innerJoinAndSelect("booking.operation", "operation")
                .leftJoinAndSelect("operation.group", "group")
                .leftJoinAndSelect("group.department", "department")

                .where("((booking.bookingStatusID = :bookingStatusID or booking.bookingStatusID = :statusPendingID) and booking.isActive = 1 and (booking.operationID = :operationID))",
                    { "bookingStatusID": filter.bookingStatusID, "statusPendingID": statusPendingID, "operationID": filter.operationID, "isViewAll": filter.isViewAll })
                .orWhere("(0 = :bookingStatusID and booking.isActive = 1 and (booking.operationID = :operationID and :isViewAll=false))",
                    { "bookingStatusID": filter.bookingStatusID, "operationID": filter.operationID, "isViewAll": filter.isViewAll })

                // view all user
                .orWhere("(:bookingStatusID=0 and booking.isActive = 1 and :isViewAll=true)",
                    { "bookingStatusID": filter.bookingStatusID, "isViewAll": filter.isViewAll })
                .orWhere("((booking.bookingStatusID = :bookingStatusID or booking.bookingStatusID = :statusPendingID) and booking.isActive = 1 and :isViewAll=true)",
                    { "bookingStatusID": filter.bookingStatusID, "statusPendingID": statusPendingID, "isViewAll": filter.isViewAll })

                // get booking by department
                .orWhere("(:bookingStatusID=0 and booking.isActive = 1 and department.ID = :departmentID and :isDepartment=true)",
                    { "bookingStatusID": filter.bookingStatusID, "departmentID": filter.departmentID, "isDepartment": filter.isDepartment })
                .orWhere("((booking.bookingStatusID = :bookingStatusID or booking.bookingStatusID = :statusPendingID) and booking.isActive = 1 and department.ID = :departmentID and :isDepartment=true)",
                    { "bookingStatusID": filter.bookingStatusID, "statusPendingID": statusPendingID, "departmentID": filter.departmentID, "isDepartment": filter.isDepartment })

                // view by group department
                .orWhere("(:bookingStatusID=0 and booking.isActive = 1 and department.ID IN (:...groupDepartment) and :isDepartment=true)",
                    { "bookingStatusID": filter.bookingStatusID, groupDepartment, "isDepartment": filter.isDepartment })
                .orWhere("((booking.bookingStatusID = :bookingStatusID or booking.bookingStatusID = :statusPendingID) and booking.isActive = 1 and department.ID IN (:...groupDepartment) and :isDepartment=true)",
                    { "bookingStatusID": filter.bookingStatusID, "statusPendingID": statusPendingID, groupDepartment, "isDepartment": filter.isDepartment })

                .getCount();
            resBody.status = Status.success;
            resBody.body = [result];
            return await Promise.resolve(resBody);
        } catch (error) {
            resBody.status = Status.server_error
            resBody.body = [error]
            return Promise.resolve(resBody)
        }
    }

    /**
    * @@method getCountBookingDetail
    */
    async getCountBookingDetail(filter: FilterReportModel): Promise<any> {
        let res: ResponseBody<any> = new ResponseBody();
        try {
            const groupDepartment = filter.departmentList;
            const result = await this.createQueryBuilder("booking")
                .innerJoinAndSelect("booking.operation", "operation")
                .leftJoinAndSelect("operation.group", "group")
                .leftJoinAndSelect("group.department", "department")

                .where("(booking.bookingStatusID = :bookingStatusID and booking.isActive = 1 and (date(booking.createDate) >= :fromDate and date(booking.createDate) <= :toDate) and (booking.operationID = :operationID))",
                    { "bookingStatusID": filter.bookingStatusID, "fromDate": filter.fromDate, "toDate": filter.toDate, "operationID": filter.operationID, "isViewAll": filter.isViewAll })
                .orWhere("(0 = :bookingStatusID and booking.isActive = 1 and (date(booking.createDate) >= :fromDate and date(booking.createDate) <= :toDate) and (booking.operationID = :operationID and :isViewAll=false))",
                    { "bookingStatusID": filter.bookingStatusID, "fromDate": filter.fromDate, "toDate": filter.toDate, "operationID": filter.operationID, "isViewAll": filter.isViewAll })

                // view all user
                .orWhere("(:bookingStatusID=0 and booking.isActive = 1 and (date(booking.createDate) >= :fromDate and date(booking.createDate) <= :toDate) and :isViewAll=true)",
                    { "bookingStatusID": filter.bookingStatusID, "fromDate": filter.fromDate, "toDate": filter.toDate, "isViewAll": filter.isViewAll })
                .orWhere("(booking.bookingStatusID = :bookingStatusID and booking.isActive = 1 and (date(booking.createDate) >= :fromDate and date(booking.createDate) <= :toDate) and :isViewAll=true)",
                    { "bookingStatusID": filter.bookingStatusID, "fromDate": filter.fromDate, "toDate": filter.toDate, "isViewAll": filter.isViewAll })

                // view by department
                .orWhere("(:bookingStatusID=0 and booking.isActive = 1 and (date(booking.createDate) >= :fromDate and date(booking.createDate) <= :toDate) and department.ID = :departmentID and :isDepartment=true)",
                    { "bookingStatusID": filter.bookingStatusID, "fromDate": filter.fromDate, "toDate": filter.toDate, "departmentID": filter.departmentID, "isDepartment": filter.isDepartment })
                .orWhere("(booking.bookingStatusID = :bookingStatusID and booking.isActive = 1 and (date(booking.createDate) >= :fromDate and date(booking.createDate) <= :toDate) and department.ID = :departmentID and :isDepartment=true)",
                    { "bookingStatusID": filter.bookingStatusID, "fromDate": filter.fromDate, "toDate": filter.toDate, "departmentID": filter.departmentID, "isDepartment": filter.isDepartment })

                // view by group department
                .orWhere("(:bookingStatusID=0 and booking.isActive = 1 and (date(booking.createDate) >= :fromDate and date(booking.createDate) <= :toDate) and department.ID IN (:...groupDepartment) and :isDepartment=true)",
                    { "bookingStatusID": filter.bookingStatusID, "fromDate": filter.fromDate, "toDate": filter.toDate, groupDepartment, "isDepartment": filter.isDepartment })
                .orWhere("(booking.bookingStatusID = :bookingStatusID and booking.isActive = 1 and (date(booking.createDate) >= :fromDate and date(booking.createDate) <= :toDate) and department.ID IN (:...groupDepartment) and :isDepartment=true)",
                    { "bookingStatusID": filter.bookingStatusID, "fromDate": filter.fromDate, "toDate": filter.toDate, groupDepartment, "isDepartment": filter.isDepartment })

                .getCount();
            res.status = Status.success;
            res.body = [result];
            return await Promise.resolve(res);
        } catch (error) {
            res.status = Status.server_error
            res.body = [error]
            return Promise.resolve(res)
        }
    }

    async getBookingByID(ID: number): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const result = await this.createQueryBuilder("booking")
                .leftJoinAndSelect("booking.carrier", "carrier")
                .leftJoinAndSelect("booking.businessPartner", "businessPartner")
                .leftJoinAndSelect("booking.container", "container")
                .leftJoinAndSelect("booking.customer", "customer")
                .leftJoinAndSelect("booking.border", "border")
                .leftJoinAndSelect("booking.pol", "pol")
                .leftJoinAndSelect("booking.pod", "pod")
                .leftJoinAndSelect("booking.operation", "operation")
                .leftJoinAndSelect("booking.broker", "broker")
                .leftJoinAndSelect("booking.broker2", "broker2")
                .leftJoinAndSelect("booking.bookingStatus", "bookingStatus")
                .leftJoinAndSelect("booking.mode", "mode")
                .leftJoinAndSelect("booking.billType", "billType")
                .leftJoinAndSelect("booking.incoterm", "incoterm")
                .leftJoinAndSelect("booking.permitBy", "permitBy")
                .leftJoinAndSelect("booking.notifyParty", "notifyParty")
                .leftJoinAndSelect("booking.consignee", "consignee")
                .leftJoinAndSelect("container.cbmUnitType", "cbmUnitType")
                .leftJoinAndSelect("container.gwUnitType", "gwUnitType")
                .leftJoinAndSelect("container.multiDelivery", "multiDelivery")
                .leftJoinAndSelect("container.quantityUnitType", "quantityUnitType")
                .leftJoinAndSelect("booking.shipperExporterSeller", "shipperExporterSeller")
                .leftJoinAndSelect("booking.billing", "billing")
                .leftJoinAndSelect("billing.billingType", "billingType")
                .leftJoinAndSelect("billing.billingStatus", "billingStatus")
                .leftJoinAndSelect("booking.subCustomer", "subCustomer")
                .leftJoinAndSelect("subCustomer.subcustom", "subcustom")
                .leftJoinAndSelect("booking.fileType", "fileType")
                .leftJoinAndSelect("customer.mandatoryData", "mandatoryData")
                .leftJoinAndSelect("booking.dutyTax", "dutyTax")
                .leftJoinAndSelect("dutyTax.dutyTaxService", "dutyTaxService")
                .leftJoinAndSelect("booking.carrierTHC", "carrierTHC")
                .leftJoinAndSelect("carrierTHC.thcRequestcarrier", "thcRequestcarrier")
                .leftJoinAndSelect("thcRequestcarrier.serviceItem", "serviceItem")

                .where("booking.ID=:ID and booking.isActive=1", { ID: ID })
                .getMany();

            resBody.body = result;
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (error) {
            resBody.status = Status.server_error;
            resBody.body = [error];
            return Promise.resolve(resBody);
        }
    }

    async getBookingContainerByID(ID: number): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const result = await this.createQueryBuilder("bookings")
                .leftJoinAndSelect("bookings.container", "container")
                .leftJoinAndSelect("bookings.customer", "customer")
                .leftJoinAndSelect("bookings.notifyParty", "notifyParty")
                .leftJoinAndSelect("bookings.consignee", "consignee")
                .leftJoinAndSelect("bookings.shipperExporterSeller", "shipperExporterSeller")
                .leftJoinAndSelect("bookings.border", "border")
                .leftJoinAndSelect("bookings.mode", "mode")
                .leftJoinAndSelect("bookings.broker", "broker")
                .leftJoinAndSelect("container.cbmUnitType", "cbmUnitType")
                .leftJoinAndSelect("container.gwUnitType", "gwUnitType")
                .leftJoinAndSelect("container.multiDelivery", "multiDelivery")
                .leftJoinAndSelect("container.quantityUnitType", "quantityUnitType")
                .leftJoinAndSelect("container.truck", "truck")
                .leftJoinAndSelect("container.cost", "cost")
                .leftJoinAndSelect("cost.status", "status")
                .leftJoinAndSelect("container.diesel", "diesel")
                .leftJoinAndSelect("diesel.booking", "booking")
                .leftJoinAndSelect("container.containerStatus", "containerStatus")
                .leftJoinAndSelect("container.bizpartner", "bizpartner")

                .where("bookings.ID=:ID and bookings.isActive=1", { ID: ID })
                .getMany();

            resBody.body = result;
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (error) {
            resBody.status = Status.server_error;
            resBody.body = [error];
            return Promise.resolve(resBody);
        }
    }

    /**
     * generate code
     */
    async getGenerateCKSNCode(ext: String) {
        try {
            let res: ResponseBody<any> = new ResponseBody()

            const x = await this.createQueryBuilder("booking")
                .getCount();
            let year = new Date().getFullYear().toString();
            //    let CKSNFile = ext+(year.substring(2,4))+"-"+(Math.floor(Math.random() * 1000000))+(x+1); 
            let trail = (Math.floor(Math.random() * 1000000)) + (x + 1);
            ext = ext.substring(ext.indexOf("("), ext.length);
            ext = ext.replace("(", "").replace(")", "").replace(" ", "");
            ext = ext.replace("##-", year.substring(2, 4) + "-");
            console.log(ext.substring(ext.indexOf("-"), ext.length));
            ext = ext.replace(ext.substring(ext.indexOf("-"), ext.length), "-" + trail);
            res.status = Status.success;
            res.body = [ext];
            res.body = [ext];
            return await Promise.resolve(res);
        }
        catch (error) {

        }
    }

    hasNumber(myString) {
        return /\d/.test(myString);
    }

    /**
   * @method getBookingByCKSNNoExpense
   * @param CKSNFile 
   * @param isViewAll 
   */
    async getBookingByCKSNNoExpense(CKSNFile, operationID, isViewAll): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            try {
                const x = await this.createQueryBuilder("booking")
                    .select("booking.ID")
                    .addSelect("booking.mbl")
                    .addSelect("booking.CKSNFile")
                    .addSelect("booking.commodity")
                    .addSelect("booking.etaPOD")
                    .addSelect("booking.etdPOL")
                    .addSelect("booking.fileTypeID")
                    .addSelect("booking.demDue")
                    .addSelect("booking.detDue")
                    .innerJoinAndSelect("booking.operation", "operation")
                    .leftJoinAndSelect("booking.container", "container")
                    .leftJoinAndSelect("container.cbmUnitType", "cbmUnitType")
                    .leftJoinAndSelect("container.gwUnitType", "gwUnitType")
                    .leftJoinAndSelect("container.quantityUnitType", "quantityUnitType")
                    .leftJoinAndSelect("booking.consignee", "consignee")
                    .leftJoinAndSelect("booking.carrier", "carrier")
                    .leftJoinAndSelect("booking.customer", "customer")
                    .leftJoinAndSelect("booking.shipperExporterSeller", "shipperExporterSeller")
                    .leftJoinAndSelect("booking.pol", "pol")
                    .leftJoinAndSelect("booking.pod", "pod")
                    .leftJoinAndSelect("booking.mode", "mode")
                    .leftJoinAndSelect("booking.subCustomer", "subCustomer")
                    .leftJoinAndSelect("subCustomer.subcustom", "subcustom")
                    .leftJoinAndSelect("booking.incoterm", "incoterm")
                    .leftJoinAndSelect("booking.fileType", "fileType")
                    .leftJoinAndSelect("container.bizpartner", "bizpartner")
                    .leftJoinAndSelect("container.truck", "truck")

                    .where("(booking.CKSNFile = :CKSNFile and booking.isActive = 1)",
                        { "CKSNFile": CKSNFile })

                    // .orWhere("(booking.CKSNFile = :CKSNFile and booking.isActive = 1 and :isViewAll=true)",
                    //     { "CKSNFile": CKSNFile, "isViewAll": isViewAll })
                    .getMany();
                resBody.body = x;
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

    /**
   * @method getBookingByCKSNNo
   */
    async getBookingByCKSNNo(filter: FilterReportModel): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        let limit = Number(process.env.limit_size);
        try {
            const groupDepartment = filter.departmentList;
            const result = await this.createQueryBuilder("booking")
                .innerJoinAndSelect("booking.operation", "operation")
                .leftJoinAndSelect("booking.customer", "customer")
                .leftJoinAndSelect("booking.consignee", "consignee")
                .leftJoinAndSelect("booking.shipperExporterSeller", "shipperExporterSeller")
                .leftJoinAndSelect("booking.businessPartner", "businessPartner")
                .leftJoinAndSelect("booking.bookingStatus", "bookingStatus")
                .leftJoinAndSelect("booking.container", "container")
                .leftJoinAndSelect("booking.broker", "broker")
                .leftJoinAndSelect("booking.broker2", "broker2")
                .leftJoinAndSelect("operation.group", "group")
                .leftJoinAndSelect("group.department", "department")
                .take(limit)

                .where("(booking.CKSNFile like :CKSNFile and booking.isActive = 1 and booking.operationID = :operationID)",
                    { "CKSNFile": "%" + filter.CKSNFile + "%", "operationID": filter.operationID, "groupID": filter.groupID })

                .orWhere("(booking.CKSNFile like :CKSNFile and booking.isActive = 1 and :isViewAll=true)",
                    { "CKSNFile": "%" + filter.CKSNFile + "%", "groupID": filter.groupID, "isViewAll": filter.isViewAll })

                // get booking by department
                .orWhere("(booking.CKSNFile like :CKSNFile and booking.isActive = 1 and department.ID = :departmentID and :isDepartment=true)",
                    { "CKSNFile": "%" + filter.CKSNFile + "%", "departmentID": filter.departmentID, "isDepartment": filter.isDepartment })

                // view by group department
                .orWhere("(booking.CKSNFile like :CKSNFile and booking.isActive = 1 and department.ID IN (:...groupDepartment) and :isDepartment=true)",
                    { "CKSNFile": "%" + filter.CKSNFile + "%", groupDepartment, "isDepartment": filter.isDepartment })

                .getMany();

            resBody.body = result;
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }

    /**
 * @method getBookingCKSNNo
 * @param
 */
    async getBookingCKSNNo(bookingStatusID): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody()

        try {
            try {
                const x = await this.createQueryBuilder("booking")

                    .innerJoinAndSelect("booking.operation", "operation")
                    .leftJoinAndSelect("booking.customer", "customer")
                    .leftJoinAndSelect("booking.businessPartner", "businessPartner")
                    .leftJoinAndSelect("booking.bookingStatus", "bookingStatus")
                    .leftJoinAndSelect("booking.container", "container")

                    .orderBy("booking.ID", "DESC")
                    .where("(booking.bookingStatusID = :bookingStatusID and booking.isActive = 1)",
                        { "bookingStatusID": bookingStatusID })
                    .orWhere("(0 = :bookingStatusID and booking.isActive = 1)",
                        { "bookingStatusID": bookingStatusID })
                    .orWhere("(:bookingStatusID=0 and booking.isActive = 1)",
                        { "bookingStatusID": bookingStatusID })
                    .orWhere("(booking.bookingStatusID = :bookingStatusID and booking.isActive = 1)",
                        { "bookingStatusID": bookingStatusID })

                    .getMany();
                console.log(x);
                resBody.body = x;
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

    async getBookingUserByID(bookingID): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const x = await this.createQueryBuilder("booking")
                .select("booking.ID")
                .addSelect("booking.CKSNFile")
                .innerJoinAndSelect("booking.operation", "operation")

                .where("(booking.ID = :bookingID and booking.isActive = 1)", { "bookingID": bookingID })
                .getMany();

            resBody.body = x;
            resBody.status = Status.success;
            return await Promise.resolve(resBody);

        } catch (error) {
            console.log(error);
            resBody.status = Status.server_error;
            resBody.body = [error];
            return Promise.resolve(resBody);
        }
    }

    /**
 * @method updateBookingOperation
 * @param
 */
    async updateBookingOperation(bookingID, operationID): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody()

        try {
            try {
                const x = await this.update({ ID: bookingID }, { operationID: operationID });
                resBody.body = ["Success"];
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

    /**
 * @method getBookingExpenseCKSNNo
 * @param
 */
    async getBookingExpenseCKSNNo(fromDate, toDate): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            try {
                const x = await this.createQueryBuilder("booking")
                    .select("booking.ID")
                    .addSelect("booking.mbl")
                    .addSelect("booking.commodity")
                    .addSelect("booking.CKSNFile")
                    .leftJoinAndSelect("booking.container", "container")
                    .leftJoinAndSelect("booking.consignee", "consignee")
                    .leftJoinAndSelect("booking.customer", "customer")
                    .leftJoinAndSelect("booking.shipperExporterSeller", "shipperExporterSeller")
                    .leftJoinAndSelect("booking.operation", "operation")
                    .leftJoinAndSelect("booking.subCustomer", "subCustomer")
                    .leftJoinAndSelect("subCustomer.subcustom", "subcustom")
                    .leftJoinAndSelect("container.bizpartner", "bizpartner")
                    .leftJoinAndSelect("container.truck", "truck")

                    .orderBy("booking.ID", "DESC")
                    .skip(0)
                    .take(50)

                    .where("(booking.isActive = 1 and (date(booking.createDate) >= :fromDate and date(booking.createDate) <= :toDate))",
                        { "fromDate": fromDate, "toDate": toDate })

                    .getMany();
                console.log(x);
                resBody.body = x;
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

    /**
 * @method getNewBooking
 * @param
 */
    async getNewBooking(fromDate: any, toDate: any, operationID: any, departmentID: any, isDepartment: any, isViewAll: any): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const result = await this.createQueryBuilder("booking")
                .select("booking.ID")
                .addSelect("booking.mbl")
                .addSelect("booking.hbl")
                .addSelect("booking.bookingNumber")
                .addSelect("booking.jobNumber")
                .addSelect("booking.CKSNFile")
                .addSelect("booking.commodity")
                .addSelect("booking.etaPOD")
                .addSelect("booking.etdPOL")
                .addSelect("booking.detDue")
                .addSelect("booking.fileTypeID")
                .addSelect("booking.demDue")
                .addSelect("booking.detDue")
                .innerJoinAndSelect("booking.operation", "operation")
                .leftJoinAndSelect("booking.container", "container")
                .leftJoinAndSelect("booking.consignee", "consignee")
                .leftJoinAndSelect("booking.carrier", "carrier")
                .leftJoinAndSelect("booking.customer", "customer")
                .leftJoinAndSelect("customer.mandatoryData", "mandatoryData")
                .leftJoinAndSelect("booking.shipperExporterSeller", "shipperExporterSeller")
                .leftJoinAndSelect("booking.pol", "pol")
                .leftJoinAndSelect("booking.pod", "pod")
                .leftJoinAndSelect("booking.mode", "mode")
                .leftJoinAndSelect("booking.incoterm", "incoterm")
                .leftJoinAndSelect("booking.fileType", "fileType")
                .leftJoinAndSelect("operation.group", "group")
                .leftJoinAndSelect("group.department", "department")

                .orderBy("booking.ID", "DESC")
                .where("booking.isActive = 1 and (date(booking.createDate) >= :fromDate and date(booking.createDate) <= :toDate and booking.operationID = :operationID)",
                    { "fromDate": fromDate, "toDate": toDate, "operationID": operationID })
                // get booking by department
                .orWhere("booking.isActive = 1 and (date(booking.createDate) >= :fromDate and date(booking.createDate) <= :toDate and department.ID = :departmentID and :isDepartment=true)",
                    { "fromDate": fromDate, "toDate": toDate, "departmentID": departmentID, "isDepartment": isDepartment })

                .orWhere("booking.isActive = 1 and (date(booking.createDate) >= :fromDate and date(booking.createDate) <= :toDate and :isViewAll=true)",
                    { "fromDate": fromDate, "toDate": toDate, "isViewAll": isViewAll })

                .getMany();

            resBody.body = result;
            resBody.status = Status.success;
            return await Promise.resolve(resBody);

        } catch (error) {
            console.log(error)
            resBody.status = Status.server_error
            resBody.body = [error]
            return Promise.resolve(resBody);
        }
    }

    async getBookingByFileBilling(CKSNFile, operationID: any, departmentID: any, isDepartment: any, isViewAll: any): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const result = await this.createQueryBuilder("booking")
                .select("booking.ID")
                .addSelect("booking.mbl")
                .addSelect("booking.hbl")
                .addSelect("booking.bookingNumber")
                .addSelect("booking.jobNumber")
                .addSelect("booking.CKSNFile")
                .addSelect("booking.commodity")
                .addSelect("booking.etaPOD")
                .addSelect("booking.etdPOL")
                .addSelect("booking.detDue")
                .addSelect("booking.fileTypeID")
                .addSelect("booking.demDue")
                .addSelect("booking.detDue")
                .innerJoinAndSelect("booking.operation", "operation")
                .leftJoinAndSelect("booking.container", "container")
                .leftJoinAndSelect("booking.consignee", "consignee")
                .leftJoinAndSelect("booking.carrier", "carrier")
                .leftJoinAndSelect("booking.customer", "customer")
                .leftJoinAndSelect("customer.mandatoryData", "mandatoryData")
                .leftJoinAndSelect("booking.shipperExporterSeller", "shipperExporterSeller")
                .leftJoinAndSelect("booking.pol", "pol")
                .leftJoinAndSelect("booking.pod", "pod")
                .leftJoinAndSelect("booking.mode", "mode")
                .leftJoinAndSelect("booking.incoterm", "incoterm")
                .leftJoinAndSelect("booking.fileType", "fileType")
                .leftJoinAndSelect("operation.group", "group")
                .leftJoinAndSelect("group.department", "department")

                .where("(booking.CKSNFile = :CKSNFile and booking.isActive = 1 and booking.operationID = :operationID)",
                    { "CKSNFile": CKSNFile, "operationID": operationID })

                // get booking by department
                .orWhere("(booking.CKSNFile = :CKSNFile and booking.isActive = 1 and department.ID = :departmentID and :isDepartment=true)",
                    { "CKSNFile": CKSNFile, "departmentID": departmentID, "isDepartment": isDepartment })

                .orWhere("(booking.CKSNFile = :CKSNFile and booking.isActive = 1 and :isViewAll=true)",
                    { "CKSNFile": CKSNFile, "isViewAll": isViewAll })

                .getMany();
            resBody.body = result;
            resBody.status = Status.success;
            return await Promise.resolve(resBody);

        } catch (error) {
            console.log(error)
            resBody.status = Status.server_error
            resBody.body = [error]
            return Promise.resolve(resBody);
        }
    }

    async getBookingStatusFilter(operationID: any, bookingStatusID: any, fromDate: any, toDate: any, departmentID: any, isDepartment: any, isViewAll: any): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const x = await this.createQueryBuilder("booking")
                .innerJoinAndSelect("booking.operation", "operation")
                .leftJoinAndSelect("booking.customer", "customer")
                .leftJoinAndSelect("booking.consignee", "consignee")
                .leftJoinAndSelect("booking.shipperExporterSeller", "shipperExporterSeller")
                .leftJoinAndSelect("booking.businessPartner", "businessPartner")
                .leftJoinAndSelect("booking.bookingStatus", "bookingStatus")
                .leftJoinAndSelect("booking.container", "container")
                .leftJoinAndSelect("booking.broker", "broker")
                .leftJoinAndSelect("operation.group", "group")
                .leftJoinAndSelect("group.department", "department")
                .orderBy("booking.ID", "DESC")

                // view by user
                .where("(booking.bookingStatusID = :bookingStatusID and booking.isActive = 1 and (date(booking.createDate) >= :fromDate and date(booking.createDate) <= :toDate) and booking.operationID = :operationID and :isViewAll=false)",
                    { "bookingStatusID": bookingStatusID, "fromDate": fromDate, "toDate": toDate, "operationID": operationID, "isViewAll": isViewAll })
                .orWhere("(:bookingStatusID = 0 and booking.isActive = 1 and (date(booking.createDate) >= :fromDate and date(booking.createDate) <= :toDate) and booking.operationID = :operationID and :isViewAll=false)",
                    { "bookingStatusID": bookingStatusID, "fromDate": fromDate, "toDate": toDate, "operationID": operationID, "isViewAll": isViewAll })

                // view by management
                .orWhere("(booking.bookingStatusID = :bookingStatusID and booking.isActive = 1 and (date(booking.createDate) >= :fromDate and date(booking.createDate) <= :toDate) and booking.operationID = :operationID and :isViewAll=true)",
                    { "bookingStatusID": bookingStatusID, "fromDate": fromDate, "toDate": toDate, "operationID": operationID, "isViewAll": isViewAll })
                .orWhere("(:bookingStatusID = 0 and booking.isActive = 1 and (date(booking.createDate) >= :fromDate and date(booking.createDate) <= :toDate) and booking.operationID = :operationID and :isViewAll=true)",
                    { "bookingStatusID": bookingStatusID, "fromDate": fromDate, "toDate": toDate, "operationID": operationID, "isViewAll": isViewAll })
                .orWhere("(booking.bookingStatusID = :bookingStatusID and booking.isActive = 1 and (date(booking.createDate) >= :fromDate and date(booking.createDate) <= :toDate) and :operationID = 0 and :isViewAll=true)",
                    { "bookingStatusID": bookingStatusID, "fromDate": fromDate, "toDate": toDate, "operationID": operationID, "isViewAll": isViewAll })
                .orWhere("(:bookingStatusID = 0 and booking.isActive = 1 and (date(booking.createDate) >= :fromDate and date(booking.createDate) <= :toDate) and :operationID = 0 and :isViewAll=true)",
                    { "bookingStatusID": bookingStatusID, "fromDate": fromDate, "toDate": toDate, "operationID": operationID, "isViewAll": isViewAll })

                // view by department
                .orWhere("(booking.bookingStatusID = :bookingStatusID and booking.isActive = 1 and (date(booking.createDate) >= :fromDate and date(booking.createDate) <= :toDate) and booking.operationID = :operationID and department.ID = :departmentID and :isDepartment=true)",
                    { "bookingStatusID": bookingStatusID, "fromDate": fromDate, "toDate": toDate, "operationID": operationID, "departmentID": departmentID, "isDepartment": isDepartment })
                .orWhere("(:bookingStatusID = 0 and booking.isActive = 1 and (date(booking.createDate) >= :fromDate and date(booking.createDate) <= :toDate) and booking.operationID = :operationID and department.ID = :departmentID and :isDepartment=true)",
                    { "bookingStatusID": bookingStatusID, "fromDate": fromDate, "toDate": toDate, "operationID": operationID, "departmentID": departmentID, "isDepartment": isDepartment })
                .orWhere("(booking.bookingStatusID = :bookingStatusID and booking.isActive = 1 and (date(booking.createDate) >= :fromDate and date(booking.createDate) <= :toDate) and :operationID = 0 and department.ID = :departmentID and :isDepartment=true)",
                    { "bookingStatusID": bookingStatusID, "fromDate": fromDate, "toDate": toDate, "operationID": operationID, "departmentID": departmentID, "isDepartment": isDepartment })
                .orWhere("(:bookingStatusID = 0 and booking.isActive = 1 and (date(booking.createDate) >= :fromDate and date(booking.createDate) <= :toDate) and :operationID = 0 and department.ID = :departmentID and :isDepartment=true)",
                    { "bookingStatusID": bookingStatusID, "fromDate": fromDate, "toDate": toDate, "operationID": operationID, "departmentID": departmentID, "isDepartment": isDepartment })

                .getMany();
            resBody.body = x;
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            let rr: ResponseBody<any> = new ResponseBody();
            rr.body = [err];
            rr.status = Status.logic_error;
            return await Promise.resolve(rr);
        }
    }

    //reporting
    async getBookingsReport(filter: FilterReportModel) {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            try {
                const x = await this.query("CALL sp_getBookingsReport('" +
                    filter.fromDate + "', '"
                    + filter.toDate + "','"
                    + filter.lastUpdate + "','"
                    + filter.customerID + "','"
                    + filter.userOperationID + "','"
                    + filter.bizPartnerID + "','"
                    + filter.bookingStatusID + "','"
                    + filter.borderID + "','"
                    + filter.selectionDate + "','"
                    + filter.CKSNFile + "','"
                    + filter.departmentID + "','"
                    + filter.isDepartment + "','"
                    + filter.isViewAll
                    + "');");
                resBody.body = x[0];
                // console.log(resBody);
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

    // get booking detail/new booking report
    async getNewbookingReport(filter: FilterReportModel) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const x = await this.query("CALL sp_getNewbookingReport('" +
                filter.fromDate + "','"
                + filter.toDate + "','"
                + filter.lastUpdate + "','"
                + filter.customerID + "','"
                + filter.userOperationID + "','"
                + filter.bizPartnerID + "','"
                + filter.bookingStatusID + "','"
                + filter.borderID + "','"
                + filter.selectionDate + "','"
                + filter.CKSNFile + "','"
                + filter.departmentID + "','"
                + filter.isDepartment + "','"
                + filter.isViewAll
                + "');");
            resBody.body = x[0];
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            console.log(err);
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }

    async getBookingsDetailReport(filter: FilterReportModel) {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            try {
                const x = await this.query("CALL sp_getBookingsDetailReport('" +
                    filter.userOperationID + "','"
                    + filter.bookingStatusID + "','"
                    + filter.fromDate + "','"
                    + filter.toDate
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

    async getNotBillingReport(filter: FilterReportModel) {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            try {
                const x = await this.query("CALL sp_getNotBillingReport('" +
                    filter.userID + "','"
                    + filter.bookingStatusID + "','"
                    + filter.fromDate + "','"
                    + filter.toDate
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

    async getCountDataInMonth(filter: FilterReportModel) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const x = await this.query("CALL sp_getCountDataInMonth('" +
                filter.fromDate + "', '"
                + filter.toDate + "', '"
                + filter.operationID
                + "');");
            resBody.body = x[0];
            resBody.status = Status.success;
            return await Promise.resolve(resBody);

        } catch (error) {
            console.log(error);
            resBody.status = Status.server_error;
            resBody.body = [error];
            return Promise.resolve(resBody);
        }
    }

    async getCountBookingStatusInMonth(filter: FilterReportModel) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            try {
                const x = await this.query("CALL sp_getCountBookingStatusInMonth('" +
                    filter.fromDate + "', '"
                    + filter.toDate + "', '"
                    + filter.operationID + "', '"
                    + filter.departmentID + "', '"
                    + filter.isDepartment
                    + "');");
                resBody.body = x[0];
                resBody.status = Status.success;
                return await Promise.resolve(resBody);
            } catch (err) {
                resBody.body = [err];
                resBody.status = Status.logic_error;
                return await Promise.resolve(resBody);
            }

        } catch (error) {
            console.log(error)
            resBody.status = Status.server_error
            resBody.body = [error]
            return Promise.resolve(resBody);
        }
    }

    async getCountMonthlyBooking(filter: FilterReportModel): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const x = await this.query("CALL sp_getCountMonthlyBooking('" +
                filter.fromDate + "', '"
                + filter.toDate + "', '"
                + filter.operationID + "', '"
                + filter.departmentID + "', '"
                + filter.isDepartment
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
    }

    async getBookingByFileDutyTax(filter: FilterReportModel): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const res = await this.createQueryBuilder("booking")
                .select("booking.ID")
                .addSelect("booking.CKSNFile")
                .addSelect("booking.commodity")
                .addSelect("booking.fileTypeID")
                .innerJoinAndSelect("booking.operation", "operation")
                .leftJoinAndSelect("booking.container", "container")
                .leftJoinAndSelect("booking.consignee", "consignee")
                .leftJoinAndSelect("booking.customer", "customer")
                .leftJoinAndSelect("booking.pod", "pod")
                .leftJoinAndSelect("booking.fileType", "fileType")
                .leftJoinAndSelect("operation.group", "group")
                .leftJoinAndSelect("group.department", "department")

                .where("(booking.CKSNFile = :CKSNFile and booking.isActive = 1 and booking.operationID = :operationID)",
                    { "CKSNFile": filter.CKSNFile, "operationID": filter.operationID })

                // get booking by department
                .orWhere("(booking.CKSNFile = :CKSNFile and booking.isActive = 1 and department.ID = :departmentID and :isDepartment=true)",
                    { "CKSNFile": filter.CKSNFile, "departmentID": filter.departmentID, "isDepartment": filter.isDepartment })

                .orWhere("(booking.CKSNFile = :CKSNFile and booking.isActive = 1 and :isViewAll=true)",
                    { "CKSNFile": filter.CKSNFile, "isViewAll": filter.isViewAll })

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

    async getBookingByFileVoucher(filter: FilterReportModel): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const res = await this.createQueryBuilder("booking")
                .select("booking.ID")
                .addSelect("booking.CKSNFile")
                .addSelect("booking.commodity")
                .addSelect("booking.fileTypeID")
                .innerJoinAndSelect("booking.operation", "operation")
                .leftJoinAndSelect("booking.container", "container")
                .leftJoinAndSelect("booking.customer", "customer")
                .leftJoinAndSelect("booking.fileType", "fileType")
                .leftJoinAndSelect("operation.group", "group")
                .leftJoinAndSelect("group.department", "department")

                .where("(booking.CKSNFile LIKE :CKSNFile and booking.isActive = 1 and booking.operationID = :operationID)",
                    { "CKSNFile": `%${filter.CKSNFile}%`, "operationID": filter.operationID })

                // get booking by department
                .orWhere("(booking.CKSNFile LIKE :CKSNFile and booking.isActive = 1 and department.ID = :departmentID and :isDepartment=true)",
                    { "CKSNFile": `%${filter.CKSNFile}%`, "departmentID": filter.departmentID, "isDepartment": filter.isDepartment })

                .orWhere("(booking.CKSNFile LIKE :CKSNFile and booking.isActive = 1 and :isViewAll=true)",
                    { "CKSNFile": `%${filter.CKSNFile}%`, "isViewAll": filter.isViewAll })

                .orderBy("booking.CKSNFile", "ASC")
                .limit(20)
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

    // get booking file from partner portal
    async getBookingByCKSNFile(filter: FilterReportModel): Promise<ResponseBody<any>> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const booking = await this.createQueryBuilder("booking")
                .select("booking.ID")
                .addSelect("booking.mbl")
                .addSelect("booking.CKSNFile")
                .addSelect("booking.commodity")
                .innerJoinAndSelect("booking.operation", "operation")
                .leftJoinAndSelect("booking.container", "container")
                .leftJoinAndSelect("booking.broker", "broker")
                .leftJoinAndSelect("booking.broker2", "broker2")
                .leftJoinAndSelect("booking.consignee", "consignee")
                .leftJoinAndSelect("booking.customer", "customer")
                .leftJoinAndSelect("booking.shipperExporterSeller", "shipperExporterSeller")
                .leftJoinAndSelect("booking.pod", "pod")
                .leftJoinAndSelect("booking.permitBy", "permitBy")
                .leftJoinAndSelect("container.bizpartner", "bizpartner")

                .where("(booking.CKSNFile = :CKSNFile and (bizpartner.userServiceID = :bizPartnerServiceID or broker.userServiceID = :brokerServiceID or broker2.userServiceID = :brokerServiceID2 or permitBy.userServiceID = :permitByServiceID) and booking.isActive = 1)",
                    { "CKSNFile": filter.CKSNFile, "bizPartnerServiceID": filter.userServiceID, "brokerServiceID": filter.userServiceID, "brokerServiceID2": filter.userServiceID, "permitByServiceID": filter.userServiceID })
                .getMany();

            if (!booking) {
                resBody.status = Status.not_found;
                resBody.body = null;
                return resBody;
            }

            resBody.body = booking;
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }

    // get booking detail from partner portal by ID
    async getBookingPartnerByID(ID: number): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const res = await this.createQueryBuilder("booking")
                .select("booking.ID")
                .addSelect("booking.mbl")
                .addSelect("booking.CKSNFile")
                .innerJoinAndSelect("booking.operation", "operation")
                .leftJoinAndSelect("booking.container", "container")
                .leftJoinAndSelect("booking.consignee", "consignee")
                .leftJoinAndSelect("booking.customer", "customer")
                .leftJoinAndSelect("booking.shipperExporterSeller", "shipperExporterSeller")
                .leftJoinAndSelect("booking.mode", "mode")
                .leftJoinAndSelect("container.bizpartner", "bizpartner")
                .leftJoinAndSelect("container.truck", "truck")

                .where("booking.ID=:ID and booking.isActive=1", { ID: ID })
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

    // get booking customer from partner portal by ID
    async getBookingCustomerPartnerByID(ID: number): Promise<ResponseBody<any>> {
        const resBody = new ResponseBody<any>();
        try {
            const booking = await this.createQueryBuilder('booking')
                .leftJoin("booking.operation", "operation")
                .leftJoin('booking.customer', 'customer')
                .leftJoin('booking.consignee', 'consignee')
                .leftJoin('booking.container', 'container', 'container.isActive = :containerActive', { containerActive: 1 })
                .select([
                    'booking.ID',
                    'customer.name',
                    'operation.firstName',
                    'operation.lastName',
                    'consignee.name'
                ])
                .addSelect('COUNT(container.ID)', 'numberOfContainer')
                .where('booking.ID = :ID', { ID })
                .andWhere('booking.isActive = :active', { active: 1 })
                .groupBy('booking.ID')
                .addGroupBy('customer.name')
                .addGroupBy('operation.firstName')
                .addGroupBy('operation.lastName')
                .addGroupBy('consignee.name')
                .getRawAndEntities();

            if (!booking.entities[0]) {
                resBody.status = Status.not_found;
                resBody.body = null;
                return resBody;
            }

            const result = {
                ...booking.entities[0],
                numberOfContainer: Number(booking.raw[0]?.numberOfContainer ?? 0)
            };

            resBody.status = Status.success;
            resBody.body = [result];
            return resBody;

        } catch (error) {
            resBody.status = Status.logic_error;
            resBody.body = error;
            return resBody;
        }
    }

    // get booking report detail from partner portal by ID
    async getPartnerReportBookingByID(ID: number): Promise<ResponseBody<any>> {
        const resBody = new ResponseBody<any>();
        try {
            const booking = await this.createQueryBuilder('booking')
                .innerJoin('booking.operation', 'operation')
                .leftJoin('booking.consignee', 'consignee')
                .select([
                    'booking.ID',
                    'operation.firstName',
                    'operation.lastName',
                    'consignee.name'
                ])
                .where('booking.ID = :ID', { ID })
                .andWhere('booking.isActive = :active', { active: 1 })
                .getOne();

            if (!booking) {
                resBody.status = Status.not_found;
                resBody.body = null;
                return resBody;
            }

            resBody.status = Status.success;
            resBody.body = [booking];
            return resBody;

        } catch (error) {
            resBody.status = Status.logic_error;
            resBody.body = error;
            return resBody;
        }
    }

}