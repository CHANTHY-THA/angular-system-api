import { Request, Response } from 'express';
import { baseController } from './base.controller';
import { getCustomRepository } from 'typeorm';
import { BillingServiceContainerRepository } from '../orm/repository/billing_service_container.repository';

export class BillingServiceContainerController extends baseController {

    constructor() {
        super();
        this.controllerName = '/billingServiceContainer/';
    }

    /**
     * @method saveServiceContainers
     * Save or update multiple service containers for a billing service
     */
    public saveServiceContainers(app): void {
        app.post(this.controllerName + 'saveServiceContainers',
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
            },
            (req: Request, res: Response) => {
                const serviceContainers = req.body;
                getCustomRepository(BillingServiceContainerRepository)
                    .saveServiceContainers(serviceContainers)
                    .then(result => res.send(result));
            }
        );
    }

    /**
     * @method getServiceContainerByServiceID
     * Get all containers linked to a specific billing service
     */
    public getServiceContainerByServiceID(app): void {
        app.post(this.controllerName + 'getServiceContainerByServiceID',
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
            },
            (req: Request, res: Response) => {
                const { serviceID } = req.body;
                getCustomRepository(BillingServiceContainerRepository)
                    .getServiceContainerByServiceID(serviceID)
                    .then(result => res.send(result));
            }
        );
    }

    /**
     * @method deleteServiceContainerByServiceID
     * Soft-delete all containers linked to a specific billing service
     */
    public deleteServiceContainerByServiceID(app): void {
        app.post(this.controllerName + 'deleteServiceContainerByServiceID',
            (req, res, next) => {
                this.mddileWare.authori_attr(req, res, next, [this.roles_all]);
            },
            (req: Request, res: Response) => {
                const { serviceID } = req.body;
                getCustomRepository(BillingServiceContainerRepository)
                    .deleteServiceContainerByServiceID(serviceID)
                    .then(result => res.send(result));
            }
        );
    }
}
