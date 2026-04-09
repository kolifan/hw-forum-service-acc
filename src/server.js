import express from 'express';
import mongoose from 'mongoose';
import config from './configuration/config.js';
import forumRoutes from './routes/post.routes.js';
import errorHandler from './middlewares/error.middleware.js';

const app = express();

app.use(express.json());
app.use('/forum', forumRoutes);
app.use(errorHandler);

const connectDB = async () => {
    try {
        if (!config.mongodb.uri) {
            throw new Error('MONGO_URI is not defined in .env');
        }

        await mongoose.connect(config.mongodb.uri, {
            dbName: config.mongodb.dbName
        });

        console.log('Connected to MongoDB');
    } catch (e) {
        console.error('Failed connecting to MongoDB:', e);
        throw e;
    }
};

async function startServer() {
    try {
        console.log('PORT:', config.port);
        console.log('DB_NAME:', config.mongodb.dbName);
        console.log('MONGO_URI exists:', !!config.mongodb.uri);

        await connectDB();

        app.listen(config.port, () =>
            console.log(`Server running on port ${config.port}. Press Ctrl+C to quit.`)
        );
    } catch (e) {
        console.error('Server startup aborted.');
        process.exit(1);
    }
}

startServer();