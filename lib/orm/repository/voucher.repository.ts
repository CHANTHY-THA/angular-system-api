import { Connection, EntityRepository, Repository } from 'typeorm';
import { Status } from '../../controller/base.controller';
import { ResponseBody } from './responseBody';
import { Voucher } from '../entity/voucher.entity';
import { VoucherSequence } from '../entity/voucher-sequence.entity';
import { VoucherServiceItem } from '../entity/voucher-service-item.entity';
import { VoucherPaymentTo } from '../entity/voucher-payment-to.entity';

@EntityRepository(Voucher)
export class VoucherRepository extends Repository<Voucher> {

    constructor(private readonly connection: Connection) {
        super();
    }

    /**
      * Generate next voucher number safely for a given type
      * - Handles monthly reset
      * - Returns both voucherNo and last month final number (backup)
      */
    async generateVoucherNumber(type: string): Promise<{ voucherNo: string, backupLastNumber: number }> {
        return await this.connection.transaction(async manager => {
            const now = new Date();
            const fullYear = now.getFullYear();
            const shortYear = Number(fullYear.toString().slice(-2));
            const month = now.getMonth() + 1;

            // Find sequence for this type/month with lock
            let sequence = await manager.findOne(VoucherSequence, {
                where: { type, year: fullYear, month },
                lock: { mode: 'pessimistic_write' },
            });

            let backupLastNumber = 0;

            if (sequence) {
                // Increment safely
                sequence.lastNumber += 1;
                backupLastNumber = sequence.backupLastNumber || 0;
            } else {
                // Previous month for backup
                const prevMonthDate = new Date(fullYear, month - 2, 1);
                const prevYear = prevMonthDate.getFullYear();
                const prevMonth = prevMonthDate.getMonth() + 1;

                const prevSequence = await manager.findOne(VoucherSequence, {
                    where: { type, year: prevYear, month: prevMonth },
                });

                backupLastNumber = prevSequence?.lastNumber || 0;

                // Create new month sequence
                sequence = manager.create(VoucherSequence, {
                    type,
                    year: fullYear,
                    month,
                    lastNumber: 1,
                    backupLastNumber,
                });
            }

            await manager.save(sequence);

            // Format voucher number: PV2511-001
            const voucherNo = `${type}${shortYear.toString().padStart(2, '0')}`
                + `${month.toString().padStart(2, '0')}-`
                + `${sequence.lastNumber.toString().padStart(3, '0')}`;

            return { voucherNo, backupLastNumber };
        });
    }

    /**
     * Save voucher request safely
     * - Saves voucherService if exists
     * - Calls generateVoucherNumber if voucherNo is missing
     * - Returns response body with voucher + backupLastNumber
     */
    async saveVoucherRequest(voucher: Voucher): Promise<ResponseBody<any>> {
        const resBody = new ResponseBody<any>();

        try {
            const savedVoucher = await this.connection.transaction(async manager => {

                if (!voucher.voucherType?.type) {
                    throw new Error('Voucher type is required');
                }

                const type = voucher.voucherType.type;

                // Save voucher service items if any
                if (voucher.voucherService && voucher.voucherService.length) {
                    for (const serviceItem of voucher.voucherService) {
                        await manager.save(VoucherServiceItem, serviceItem);
                    }
                }

                let backupLastNumber = 0;

                // Generate voucher number if missing
                if (!voucher.voucherNo) {
                    const result = await this.generateVoucherNumber(type);
                    voucher.voucherNo = result.voucherNo;
                    backupLastNumber = result.backupLastNumber;
                }

                // Capture paymentToList then strip it — TypeORM must not touch the junction table during voucher save
                const paymentToInput = voucher.paymentToList ?? [];
                delete voucher.paymentToList;

                // Save voucher
                const resultVoucher = await manager.save(Voucher, voucher);

                // Build junction rows to insert
                let itemsToInsert: VoucherPaymentTo[] = [];

                if (paymentToInput.length) {
                    itemsToInsert = paymentToInput.map((pt, index) => {
                        const item = new VoucherPaymentTo();
                        item.voucherID = resultVoucher.ID;
                        item.carrierID = pt.carrierID;
                        item.sortOrder = index;
                        return item;
                    });
                } else if (resultVoucher.paymentToID) {
                    // Migrate old single paymentToID on first save if no junction rows exist
                    const existing = await manager.count(VoucherPaymentTo, { where: { voucherID: resultVoucher.ID } });
                    if (existing === 0) {
                        const item = new VoucherPaymentTo();
                        item.voucherID = resultVoucher.ID;
                        item.carrierID = resultVoucher.paymentToID;
                        item.sortOrder = 0;
                        itemsToInsert = [item];
                    }
                }

                if (itemsToInsert.length) {
                    await manager.delete(VoucherPaymentTo, { voucherID: resultVoucher.ID });
                    await manager.save(VoucherPaymentTo, itemsToInsert);
                }

                return resultVoucher;
            });

            resBody.body = [savedVoucher];
            resBody.status = Status.success;
            return resBody;

        } catch (error) {
            resBody.status = Status.logic_error;
            resBody.body = null;
            console.error('Error saving voucher:', error);
            return resBody;
        }
    }

    async getPaymentVoucherByID(ID: number): Promise<ResponseBody<any>> {
        const resBody = new ResponseBody<any>();
        try {
            const result = await this.createQueryBuilder("voucher")
                .innerJoinAndSelect("voucher.user", "user")
                .leftJoinAndSelect("voucher.paymentTo", "paymentTo")
                .leftJoinAndSelect("voucher.voucherType", "voucherType")
                .leftJoinAndSelect("voucher.voucherStatus", "voucherStatus")
                .leftJoinAndSelect("voucher.voucherService", "voucherService")
                .leftJoinAndSelect("voucherService.coa", "coa")
                .leftJoinAndSelect("voucherService.booking", "serviceBooking")
                .leftJoinAndSelect("voucher.paymentToList", "paymentToList")
                .leftJoinAndSelect("paymentToList.carrier", "paymentToCarrier")

                .where("voucher.ID=:ID and voucher.isActive=1", { ID: ID })
                .orderBy("voucherService.sortOrder", "ASC")
                .addOrderBy("voucherService.ID", "ASC")
                .addOrderBy("paymentToList.sortOrder", "ASC")
                .getOne()

            if (!result) {
                resBody.status = Status.not_found;
                resBody.body = ['Payment voucher not found'];
                return resBody;
            }

            resBody.status = Status.success;
            resBody.body = [result];
            return resBody;

        } catch (error) {
            resBody.status = Status.logic_error;
            resBody.body = [error.message];
            return resBody;
        }
    }

    async getPaymentVoucherList(filter: FilterReportModel): Promise<ResponseBody<any>> {
        const resBody = new ResponseBody<any>();
        try {
            const qb = this.createQueryBuilder("voucher")
                .innerJoinAndSelect("voucher.user", "user")
                .leftJoinAndSelect("voucher.paymentTo", "paymentTo")
                .leftJoinAndSelect("voucher.voucherStatus", "voucherStatus")
                .leftJoinAndSelect("voucher.paymentToList", "paymentToList")
                .leftJoinAndSelect("paymentToList.carrier", "paymentToCarrier")
                .where("voucher.isActive = 1");

            if (!filter.isViewAll) {
                qb.andWhere("voucher.userID = :userID", { userID: filter.userID });
            }

            const result = await qb
                .addOrderBy("voucher.modified_at", "DESC")
                .addOrderBy("paymentToList.sortOrder", "ASC")
                .skip(filter.pageIndex)
                .take(filter.pageSize)
                .getManyAndCount();

            resBody.body = [{ data: result[0], total: result[1] }];
            resBody.status = Status.success;
            return resBody;

        } catch (error) {
            resBody.status = Status.logic_error;
            resBody.body = [error.message];
            return resBody;
        }
    }

    async getPaymentVoucherListByFilter(filter: FilterReportModel): Promise<ResponseBody<any>> {
        const resBody = new ResponseBody<any>();
        try {
            const qb = this.createQueryBuilder("voucher")
                .innerJoinAndSelect("voucher.user", "user")
                .leftJoinAndSelect("voucher.paymentTo", "paymentTo")
                .leftJoinAndSelect("voucher.voucherStatus", "voucherStatus")
                .leftJoinAndSelect("voucher.paymentToList", "paymentToList")
                .leftJoinAndSelect("paymentToList.carrier", "paymentToCarrier")
                .leftJoinAndSelect("user.group", "group")
                .leftJoinAndSelect("group.department", "department")
                .where("voucher.isActive = 1");

            // Date range
            if (filter.fromDate && filter.toDate) {
                qb.andWhere("date(voucher.created_at) >= :fromDate and date(voucher.created_at) <= :toDate",
                    { fromDate: filter.fromDate, toDate: filter.toDate });
            }

            // Status filter (0 = all)
            if (filter.statusID && filter.statusID !== 0) {
                qb.andWhere("voucher.voucherStatusID = :statusID", { statusID: filter.statusID });
            }

            // Voucher type filter (0 = all)
            if (filter.voucherTypeID && filter.voucherTypeID !== 0) {
                qb.andWhere("voucher.voucherTypeID = :voucherTypeID", { voucherTypeID: filter.voucherTypeID });
            }

            // Permission: isViewAll > isDepartment > own records only
            if (filter.isViewAll) {
                // If a specific user was selected from the filter dropdown (not "All"), apply it
                if (filter.userID && filter.userID !== 0) {
                    qb.andWhere("voucher.userID = :userID", { userID: filter.userID });
                }
            } else if (filter.isDepartment) {
                qb.andWhere("department.ID = :departmentID", { departmentID: filter.departmentID });
            } else {
                qb.andWhere("voucher.userID = :userID", { userID: filter.userID });
            }

            const result = await qb
                .addOrderBy("voucher.modified_at", "DESC")
                .addOrderBy("paymentToList.sortOrder", "ASC")
                .skip(filter.pageIndex)
                .take(filter.pageSize)
                .getManyAndCount();

            resBody.body = [{ data: result[0], total: result[1] }];
            resBody.status = Status.success;
            return resBody;

        } catch (error) {
            resBody.status = Status.logic_error;
            resBody.body = [error.message];
            return resBody;
        }
    }

    async deleteVoucherByID(ID: number): Promise<ResponseBody<any>> {
        const resBody = new ResponseBody<any>();
        try {
            await this.update({ ID: ID }, {
                isActive: false
            })

            resBody.status = Status.success;
            resBody.body = [Status.success];
            return resBody;

        } catch (error) {
            resBody.status = Status.logic_error;
            resBody.body = [error.message];
            return resBody;
        }
    }

    async getPaymentVoucherBySearch(filter: FilterReportModel): Promise<ResponseBody<any>> {
        const resBody = new ResponseBody<any>();
        try {
            const voucherNo = `%${filter.criterial ?? ''}%`;

            const qb = this.createQueryBuilder('voucher')
                .innerJoinAndSelect('voucher.user', 'user')
                .leftJoinAndSelect('voucher.paymentTo', 'paymentTo')
                .leftJoinAndSelect('voucher.voucherStatus', 'voucherStatus')
                .leftJoinAndSelect('voucher.paymentToList', 'paymentToList')
                .leftJoinAndSelect('paymentToList.carrier', 'paymentToCarrier')
                .where('voucher.isActive = 1')
                .andWhere('voucher.voucherNo LIKE :voucherNo', { voucherNo });

            if (filter.isViewAll) {
                // If a specific user was selected (not "All"), apply it
                if (filter.userID && filter.userID !== 0) {
                    qb.andWhere('voucher.userID = :userID', { userID: filter.userID });
                }
            } else if (filter.isDepartment) {
                qb.innerJoin('user.group', 'group')
                    .innerJoin('group.department', 'department')
                    .andWhere('department.ID = :departmentID', { departmentID: filter.departmentID });
            } else {
                qb.andWhere('voucher.userID = :userID', { userID: filter.userID });
            }

            const [data, total] = await qb
                .orderBy('voucher.modified_at', 'DESC')
                .getManyAndCount();

            resBody.body = [{ data, total }];
            resBody.status = Status.success;
            return resBody;
        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return resBody;
        }
    }

    async getVoucherEnterBatchReport(filter: FilterReportModel): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const typeCodes = (filter.voucherTypeCodes && filter.voucherTypeCodes.length)
                ? filter.voucherTypeCodes.join(',')
                : '';
            const result = await this.query("CALL sp_getVoucherEnterBatchReport('" +
                filter.fromDate + "', '"
                + filter.toDate + "','"
                + filter.paymentToID + "','"
                + filter.userID + "','"
                + filter.statusID + "','"
                + filter.selectionDate + "','"
                + filter.CKSNFile + "','"
                + filter.voucherNo + "','"
                + typeCodes
                + "');");
            resBody.body = result[0];
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }

    async getVoucherExpenseBatchReport(filter: FilterReportModel): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const typeCodes = (filter.voucherTypeCodes && filter.voucherTypeCodes.length)
                ? filter.voucherTypeCodes.join(',')
                : '';
            const result = await this.query("CALL sp_getVoucherExpenseBatchReport('" +
                filter.fromDate + "', '"
                + filter.toDate + "','"
                + filter.paymentToID + "','"
                + filter.userID + "','"
                + filter.statusID + "','"
                + filter.selectionDate + "','"
                + filter.CKSNFile + "','"
                + filter.voucherNo + "','"
                + typeCodes
                + "');");
            resBody.body = result[0];
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }

    async getVoucherSummaryReport(filter: FilterReportModel): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const result = await this.query("CALL sp_getVoucherSummaryReport('" +
                filter.fromDate + "', '"
                + filter.toDate + "','"
                + filter.paymentToID + "','"
                + filter.userID + "','"
                + filter.statusID + "','"
                + filter.selectionDate + "','"
                + filter.CKSNFile + "','"
                + filter.voucherNo
                + "');");
            resBody.body = result[0];
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }

    async updateVoucherServiceOrder(items: { ID: number; sortOrder: number }[]): Promise<ResponseBody<any>> {
        const resBody = new ResponseBody<any>();
        try {
            await this.connection.transaction(async manager => {
                for (const item of items) {
                    await manager.update(VoucherServiceItem, { ID: item.ID }, { sortOrder: item.sortOrder });
                }
            });
            resBody.status = Status.success;
            resBody.body = [Status.success];
            return resBody;
        } catch (error) {
            resBody.status = Status.logic_error;
            resBody.body = [error.message];
            return resBody;
        }
    }

    async updateVoucherStatus(voucher: Voucher): Promise<ResponseBody<any>> {
        const resBody = new ResponseBody<any>();
        try {
            await this.update({ ID: voucher.ID }, {
                voucherStatusID: voucher.voucherStatusID,
                modified_at: voucher.modified_at,
                modified_by: voucher.modified_by,
                completed_at: voucher.completed_at
            })

            resBody.status = Status.success;
            resBody.body = [Status.success];
            return resBody;

        } catch (error) {
            resBody.status = Status.logic_error;
            resBody.body = [error.message];
            return resBody;
        }
    }

}
