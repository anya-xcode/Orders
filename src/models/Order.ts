export interface IOrder {
    id: number;
    item: string;
    qty: number;
    price: number;
}

export class Order implements IOrder {
    id: number;
    item: string;
    qty: number;
    price: number;

    constructor(id: number, item: string, qty: number, price: number) {
        this.id = id;
        this.item = item;
        this.qty = qty;
        this.price = price;
    }
}
