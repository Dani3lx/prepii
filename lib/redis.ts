import { createClient } from "redis";

const redisClient = createClient({
    username: process.env.REDIS_USERNAME,
    password: process.env.REDIS_PASSWORD,
    socket: {
        host: process.env.REDIS_HOST!,
        port: Number(process.env.REDIS_PORT),
        connectTimeout: 5000,
        reconnectStrategy: (retries) => (retries >= 1 ? false : 250),
    },
    disableOfflineQueue: true,
});

redisClient.on("error", (err) => console.log("Redis Client Error", err));

async function connectRedis() {
    if (!redisClient.isOpen) {
        await redisClient.connect();
    }
}

export { redisClient, connectRedis };
