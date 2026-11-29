
import dotenv from 'dotenv';

dotenv.config();

const port = Number(process.env.PORT ?? 3000);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('Invalid PORT: must be an integer between 1 and 65535');
}

const nodeEnv = process.env.NODE_ENV ?? 'development';

if (!['development', 'production', 'test'].includes(nodeEnv)) {
    throw new Error('Invalid NODE_ENV');
}

export const env = {
    PORT: port,
    NODE_ENV: nodeEnv,
    DATABASE_URL: process.env.DATABASE_URL
};
