import { Router } from 'express';
import { OrderController } from '../controllers/OrderController';
import { OrderService } from '../services/OrderService';

export class OrderRoutes {
    public router: Router;
    private ctrl: OrderController;

    constructor() {
        this.router = Router();
        const svc = new OrderService();
        this.ctrl = new OrderController(svc);
        this.init();
    }

    private init(): void {
        this.router.post('/order', this.ctrl.create);
        this.router.get('/order', this.ctrl.getAll);
        this.router.put('/order', this.ctrl.update);
        this.router.delete('/order', this.ctrl.delete);
    }
}
