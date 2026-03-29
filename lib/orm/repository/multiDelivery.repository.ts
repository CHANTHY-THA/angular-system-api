import { EntityRepository, Repository } from 'typeorm';
import { MultipleDelivery } from '../entity/multipleDelivery.entity';

@EntityRepository(MultipleDelivery)
export class MultiDeliveryRepository extends Repository<MultipleDelivery> {

}