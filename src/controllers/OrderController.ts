import { Request, Response } from 'express';
import { OrderService } from '../services/OrderService';

export class OrderController {
    private svc: OrderService;

    constructor(svc: OrderService) {
        this.svc = svc;
    }

    create = (req: Request, res: Response): void => {
        const { item, qty, price } = req.body;
        const order = this.svc.create({ item, qty, price });
        res.status(201).json(order);
    };

    getAll = (req: Request, res: Response): void => {
        const orders = this.svc.getAll();
        res.json(orders);
    };

    update = (req: Request, res: Response): void => {
        const { id, item, qty, price } = req.body;
        const order = this.svc.update(id, { item, qty, price });
        if (!order) {
            res.status(404).json({ msg: 'Not found' });
            return;
        }
        res.json(order);
    };

    delete = (req: Request, res: Response): void => {
        const { id } = req.body;
        const ok = this.svc.delete(id);
        if (!ok) {
            res.status(404).json({ msg: 'Not found' });
            return;
        }
        res.json({ msg: 'Deleted' });
    };
}
