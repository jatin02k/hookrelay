import express, { type Request, type Response } from 'express';
import { reqLogger } from './middleware/request-logger.js';
import { errorHandler } from './middleware/error-handler.js';
import endpointRoutes from './modules/endpoints/endpoint.routes.js';
import swaggerUi from "swagger-ui-express";
import { generateOpenApiDoc } from './docs/openapi.js';

const app = express();

app.use(express.json());

app.use(reqLogger);


const openApiDoc = generateOpenApiDoc();

// Serves the interactive UI at http://localhost:3000/docs
app.use("/docs", swaggerUi.serve, swaggerUi.setup(openApiDoc));

// Optional: Expose raw JSON spec at http://localhost:3000/openapi.json
app.get("/openapi.json", (_req, res) => res.json(openApiDoc));
app.use('/endpoints', endpointRoutes)

app.get('/', (req: Request, res: Response)=>{
    console.log('Welcome to HookRelay');
    res.status(200).json({ message: 'Welcome to HookRelay' });
})
app.get('/health', (req: Request, res: Response)=>{
    res.status(200).json({status:'ok'})
});
app.get("/test-error", (req, res) => {
  throw new Error("Test error");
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

