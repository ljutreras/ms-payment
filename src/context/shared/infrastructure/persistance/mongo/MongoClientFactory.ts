import { MongoClient } from "mongodb";
import { MongoConfig } from "./MongoConfig";

export class MongoClientFactory {
    private client: MongoClient | null = null;
    private config: MongoConfig;

    constructor(config: MongoConfig) {
        this.config = config;
    }

    async getClient(): Promise<MongoClient> {
        if (!this.client) {
            try {
                this.client = new MongoClient(this.config.url); // Utiliza la URL desde el config inyectado
                await this.client.connect();
            } catch (e) {
                throw new Error('❌ Error initializing MongoDB client');
            }
        }
        return this.client;
    }

    async closeClient(): Promise<void> {
        if (this.client) {
            try {
                await this.client.close();
                this.client = null;
            } catch (e) {
                throw new Error('❌ Error closing MongoDB connection');
            }
        }
    }
}
