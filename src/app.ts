import express from 'express';
import { OrderRoutes } from './routes/OrderRoutes';

const app = express();

app.use(express.json());

const orderRoutes = new OrderRoutes();
app.use(orderRoutes.router);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
