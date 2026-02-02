import { Order, IOrder } from '../models/Order';

export class OrderService {
    private orders: Order[] = [];
    private nextId: number = 1;

    create(data: Omit<IOrder, 'id'>): Order {
        const order = new Order(this.nextId++, data.item, data.qty, data.price);
        this.orders.push(order);
        return order;
    }

    getAll(): Order[] {
        return this.orders;
    }

    update(id: number, data: Partial<Omit<IOrder, 'id'>>): Order | null {
        const order = this.orders.find(o => o.id === id);
        if (!order) return null;
        if (data.item) order.item = data.item;
        if (data.qty) order.qty = data.qty;
        if (data.price) order.price = data.price;
        return order;
    }

    delete(id: number): boolean {
        const idx = this.orders.findIndex(o => o.id === id);
        if (idx === -1) return false;
        this.orders.splice(idx, 1);
        return true;
    }
}
