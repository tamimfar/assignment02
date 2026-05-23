import express, { type Application } from 'express';
import authRoute from './modules/auth/auth.route';
import issueRoute from './modules/issus/issue.route';
import GlobalErrorHandlerMiddleware from './middlewares/GlobalErrorHandlerMiddleware';
import { dbInit } from './db';

const app: Application = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ❗ safer DB init (run once)
let dbInitialized = false;

const initDB = async () => {
    if (!dbInitialized) {
        await dbInit();
        dbInitialized = true;
    }
};

initDB();



app.get('/', (req, res) => {
    res.send('Hello World! Your API is working perfectly on Vercel.');
});

app.use('/api/auth', authRoute.router);
app.use('/api/issues', issueRoute.router);

app.use(GlobalErrorHandlerMiddleware);

export default app;