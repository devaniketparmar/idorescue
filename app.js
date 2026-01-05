import 'dotenv/config';
import fastify from 'fastify'; 
import { PORT } from './src/config/config.js';
import connectDB from './src/config/connect.js';
const start = async () => {
    const dbConnected = await connectDB(process.env.MONGO_URL);
    if (!dbConnected) {
        console.warn(
            'Warning: MongoDB is not connected. The server will continue to run but database features may be unavailable.'
        );
    }

        const app = fastify();

        try {
            const address = await app.listen({ port: PORT, host: '0.0.0.0' });
            console.log(`Server listening at http://localhost:${PORT}`);
        } catch (err) {
            if (err && err.code === 'EADDRINUSE') {
                console.error(
                    `Port ${PORT} is already in use. Stop the process using that port or change PORT in your environment.`
                );
            } else {
                console.error('Failed to start server:', err);
            }
            process.exit(1);
        }
};

start();