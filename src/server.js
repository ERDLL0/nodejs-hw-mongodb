import express from 'express';
import cors from 'cors';
import pinoHttp from 'pino-http';
import {
    getContactsController,
    getContactByIdController,
} from './controllers/contacts.js';

export const setupServer = () => {
    const app = express();

    app.use(cors());
    app.use(pinoHttp());
    app.use(express.json());

    app.get('/contacts', getContactsController);
    app.get('/contacts/:contactId', getContactByIdController);

    app.get('/', (req, res) => {
        res.json({ message: 'Hello World!' });
    });

    app.use((req, res) => {
        res.status(404).json({ message: 'Not found' });
    });

    // eslint-disable-next-line no-unused-vars
    app.use((err, req, res, _next) => {
        const { status = 500, message = 'Server error' } = err;
        res.status(status).json({ message });
    });

    const PORT = process.env.PORT || 3000;

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
};
