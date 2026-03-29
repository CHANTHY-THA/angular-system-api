import { VoucherItem } from '../entity/voucher-item.entity';
import { EntityRepository, Like, Repository } from 'typeorm';
import { Status } from '../../controller/base.controller';
import { ResponseBody } from './responseBody';

@EntityRepository(VoucherItem)
export class VoucherItemRepository extends Repository<VoucherItem> {

    async createServiceItem(voucherItem: VoucherItem): Promise<ResponseBody<any>> {
        const resBody = new ResponseBody<any>();

        try {
            const normalizedName = voucherItem.name;

            const existingItem = await this.findOne({
                where: {
                    name: normalizedName
                }
            });

            if (existingItem) {
                resBody.status = Status.logic_error;
                resBody.body = [`Voucher item name already exists`];
                return resBody;
            }

            voucherItem.name = normalizedName;

            const result = await this.save(voucherItem);

            resBody.status = Status.success;
            resBody.body = [result];
            return resBody;

        } catch (error) {
            resBody.status = Status.logic_error;
            resBody.body = [error.message];
            return resBody;
        }
    }

    async getServiceItemByID(ID: number): Promise<ResponseBody<any>> {
        const resBody = new ResponseBody<any>();

        try {
            const item = await this.createQueryBuilder("voucher")
                .leftJoinAndSelect("voucher.coa", "coa")
                .where("voucher.ID = :id", { id: ID })
                .andWhere("voucher.isActive = :isActive", { isActive: true })
                .getOne();
            resBody.status = Status.success;
            resBody.body = [item];
            return resBody;

        } catch (error) {
            resBody.status = Status.logic_error;
            resBody.body = [error.message];
            return resBody;
        }
    }

    async getServiceItemList(): Promise<ResponseBody<any>> {
        const resBody = new ResponseBody<any>();

        try {
            const items = await this.createQueryBuilder("voucher")
                .leftJoinAndSelect("voucher.coa", "coa")
                .where("voucher.isActive = :isActive", { isActive: true })
                .orderBy("voucher.ID", "ASC")
                .getMany();

            resBody.status = Status.success;
            resBody.body = items;
            return resBody;

        } catch (error) {
            resBody.status = Status.logic_error;
            resBody.body = [error.message];
            return resBody;
        }
    }

    async deleteServiceItemByID(ID: number): Promise<ResponseBody<any>> {
        const resBody = new ResponseBody<any>();
        try {
            const result = await this.createQueryBuilder()
                .update(VoucherItem)
                .set({ isActive: false })
                .where("ID = :ID", { ID: ID })
                .execute();

            resBody.status = Status.success;
            resBody.body = [result];
            return resBody;

        } catch (error) {
            resBody.status = Status.logic_error;
            resBody.body = [error.message];
            return resBody;
        }
    }

    async searchServiceItemByName(searchData: any): Promise<ResponseBody<any>> {
        const resBody = new ResponseBody<any>();
        try {
            const nameToSearch = searchData.name || '';

            const items = await this.find({
                where: {
                    name: Like(`%${nameToSearch}%`),
                    isActive: true
                },
                take: 10
            });

            resBody.status = Status.success;
            resBody.body = items;
            return resBody;
        } catch (error) {
            resBody.status = Status.logic_error;
            resBody.body = [error.message];
            return resBody;
        }
    }

    async updateServiceItem(id: number, voucherItem: VoucherItem): Promise<ResponseBody<any>> {
        const resBody = new ResponseBody<any>();

        try {
            const currentItem = await this.findOne({ where: { ID: id } });

            if (!currentItem) {
                resBody.status = Status.logic_error;
                resBody.body = [`Voucher item with ID ${id} not found`];
                return resBody;
            }

            const normalizedName = voucherItem.name;

            if (normalizedName !== currentItem.name) {
                const existingItem = await this.findOne({
                    where: {
                        name: normalizedName
                    }
                });

                if (existingItem) {
                    resBody.status = Status.logic_error;
                    resBody.body = [`Voucher item name already exists`];
                    return resBody;
                }
            }

            // Update the item
            voucherItem.name = normalizedName;
            await this.update(id, voucherItem);

            // Fetch the updated item
            const updatedItem = await this.findOne({ where: { ID: id } });

            resBody.status = Status.success;
            resBody.body = [updatedItem];
            return resBody;

        } catch (error) {
            resBody.status = Status.logic_error;
            resBody.body = [error.message];
            return resBody;
        }
    }

}
