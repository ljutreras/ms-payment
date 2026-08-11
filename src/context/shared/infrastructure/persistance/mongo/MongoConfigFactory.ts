import config from "@app/config";
import { MongoConfig } from "./MongoConfig";

export class MongoConfigFactory {
    static createConfig(): MongoConfig {
      return {
        url: config.MONGO.URL,
      };
    }
  }