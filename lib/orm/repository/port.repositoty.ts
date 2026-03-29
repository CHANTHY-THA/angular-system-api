
import { EntityRepository } from 'typeorm';
import { Repository } from 'typeorm';
import { ResponseBody } from '../../orm/repository/responseBody';
import { Status } from '../../controller/base.controller';
import { Port } from '../entity/port.entity';

@EntityRepository(Port)
export class PortRepository extends Repository<Port> {
    getPortList(portType: number): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            return this.createQueryBuilder("port")
                .where("port.portType = :portType and port.isActive = 1", { portType: portType })
                .orderBy('port.port', 'ASC')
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
            resBody.status = Status.server_error
            resBody.body = [error]
            return Promise.resolve(resBody);
        }
    }

    getPortByCountryList(portType: number, country: string): Promise<any> {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            return this.createQueryBuilder("port")
                .where("port.portType = :portType and port.country = :country and port.isActive = 1",
                    { portType: portType, country: country })
                .orderBy('port.port', 'ASC')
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
            resBody.status = Status.server_error
            resBody.body = [error]
            return Promise.resolve(resBody);
        }
    }

    getPortListWithSize(pageIndex, pageSize) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            return this.createQueryBuilder("port")
                .skip(pageIndex)
                .take(pageSize)
                .where("port.isActive = 1")
                .orderBy("port.ID", 'DESC')
                .getMany()
                .then(res => {
                    resBody.body = res
                    resBody.status = Status.success
                    return Promise.resolve(resBody)
                })
                .catch(err => {
                    resBody.body = [err]
                    resBody.status = Status.logic_error
                    return Promise.resolve(resBody)
                })
        }
        catch (err) {
            resBody.status = Status.logic_error
            resBody.body = [err]
            return Promise.resolve(resBody)
        }
    }

    async getPortByID(ID: any) {
        let resBody: ResponseBody<any> = new ResponseBody();
        try {
            const res = await this.createQueryBuilder("port")
                .where("port.isActive = 1 and port.ID = :ID", { ID: ID })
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

    addPort(port: Port) {
        let resBody: ResponseBody<any> = new ResponseBody()
        try {
            return this.save(port).then(res => {
                resBody.body = ["1"]
                resBody.status = Status.success
                return Promise.resolve(resBody);
            })
                .catch(err => {
                    resBody.status = Status.logic_error
                    resBody.body = [err.message]
                    return Promise.resolve(resBody);
                })
        } catch (error) {
            resBody.status = Status.server_error
            resBody.body = [error]
            return Promise.resolve(resBody)
        }
    }

    getCountPorts(): Promise<any> {
        let res: ResponseBody<any> = new ResponseBody();
        try {
            return this.createQueryBuilder("port")
                .where("port.isActive = 1")
                .getCount().then(
                    x => {
                        res.status = Status.success
                        res.body = [x]
                        return Promise.resolve(res)
                    }
                )
        } catch (error) {
            res.status = Status.server_error
            res.body = [error]
            return Promise.resolve(res)
        }
    }

    getPortByName(name): Promise<any> {
        let res: ResponseBody<any> = new ResponseBody()
        try {
            return this.createQueryBuilder("port")
                .where("REPLACE(lower(port),' ','') like :name and port.isActive = 1",
                    { "name": '%' + name.toLowerCase().replace(/\s+/g, "") + '%' })
                .getMany().then(
                    x => {
                        res.status = Status.success
                        res.body = x
                        return Promise.resolve(res)
                    }
                )
        } catch (error) {
            res.status = Status.server_error
            res.body = [error]
            return Promise.resolve(res)
        }
    }

}