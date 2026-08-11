import { Collection, Db } from 'mongodb';
import { MongoClientFactory } from './MongoClientFactory';

export class MongoRepository {
  private clientFactory: MongoClientFactory;
  private database: string;

  constructor(clientFactory: MongoClientFactory, database: string) {
    this.clientFactory = clientFactory;
    this.database = database;
  }

  /**
   * Obtiene una colección específica de la base de datos.
   * @param collectionName El nombre de la colección.
   * @returns La colección especificada.
   */
  async getCollection(collectionName: string): Promise<Collection> {
    const client = await this.clientFactory.getClient();
    const database: Db = client.db(this.database);
    return database.collection(collectionName);
  }

  /**
   * Método genérico para persistir un documento en la colección dada.
   * @param collectionName El nombre de la colección.
   * @param id El identificador del documento.
   * @param document El documento a persistir.
   */
  async persist(collectionName: string, id: string, document: any): Promise<void> {
    const collection = await this.getCollection(collectionName);
    await collection.updateOne({ _id: id }, { $set: document }, { upsert: true });
  }
}
