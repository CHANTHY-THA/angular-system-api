import { EntityRepository, Repository } from 'typeorm';
import { ResponseBody } from './responseBody';
import { Status } from '../../controller/base.controller';
import { Notification } from '../entity/notification.entity';
import { User } from '../entity/user';

@EntityRepository(Notification)
export class NotificationRepository extends Repository<Notification> {

    async onSaveNotification(messages: Notification) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const users = await User.find({ where: { isActive: 1 } });
            const notifications = users.map(user => {
                const notification = new Notification();
                notification.message = `${messages.message}`;
                notification.module = `${messages.module}`;
                notification.referenceID = messages.referenceID;
                notification.user = user;
                notification.isRead = false;
                return notification;
            });

            await this.insert(notifications);
            resBody.body = [Status.success];
            resBody.status = Status.success;
            return resBody;
        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return resBody;
        }
    }

    async onSaveNotificationByUser(messages: Notification) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const users = await User.find({ where: { ID: messages.userID, isActive: 1 } });
            const notifications = users.map(user => {
                const notification = new Notification();
                notification.message = `${messages.message}`;
                notification.module = `${messages.module}`;
                notification.referenceID = messages.referenceID;
                notification.user = user;
                notification.isRead = false;
                return notification;
            });

            await this.insert(notifications);
            resBody.body = [Status.success];
            resBody.status = Status.success;
            return resBody;
        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return resBody;
        }
    }

    async getNotifications(filter: FilterReportModel) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const res = await this.createQueryBuilder("notification")
                .orderBy("notification.createdAt", "DESC")
                .where("notification.isRead = false and notification.userID = :userID",
                    { "userID": filter.userID }
                )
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

    async updateNotification(notification: Notification) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            await this.update(notification.ID, { ...notification, isRead: true });
            resBody.body = [Status.success];
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }

    async deleteNotification(notification: Notification) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            await this.delete({ ID: notification.ID });
            resBody.body = [Status.success];
            resBody.status = Status.success;
            return await Promise.resolve(resBody);
        } catch (err) {
            resBody.body = [err];
            resBody.status = Status.logic_error;
            return await Promise.resolve(resBody);
        }
    }
}