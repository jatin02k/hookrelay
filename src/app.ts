import express, { type Request, type Response } from 'express';
import { reqLogger } from './middleware/request-logger.js';
import { errorHandler } from './middleware/error-handler.js';

const app = express();

app.use(express.json());

app.use(reqLogger);

app.get('/', (req: Request, res: Response)=>{
    console.log('Welcome to HookRelay');
    res.status(200).json({ message: 'Welcome to HookRelay' });
})
app.get('/health', (req: Request, res: Response)=>{
    res.status(200).json({status:'ok'})
});

app.get("/test-error", (req,res,next) => {
    next(new Error("Something went wrong"))
});

app.use((req,res)=>{
    res.status(404).json({
        error:{
            message: "Route not Found",
            code: "NOT_FOUND"
        }
    });
});

app.use(errorHandler);


export default app

