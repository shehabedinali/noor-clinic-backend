// request-logs-model.ts - A mongoose model
//
// See http://mongoosejs.com/docs/models.html
// for more of what you can do here.
import { Application } from '../declarations';
import { Model, Mongoose } from 'mongoose';

export default function (app: Application): Model<any> {
  const modelName = 'requestLogs';
  const mongooseClient: Mongoose = app.get('mongooseClient');
  const { Schema } = mongooseClient;
  const schema = new Schema({
    incomingRequest: { type: String, required: true },
    incomingData: { type: Object, required: true },
    credential: { type: mongooseClient.Schema.Types.ObjectId, required: false },
    status: { type: String, enum: ["on-request", "failed", "succeed"] },
    response: { type: String, required: false },
    service: { type: String, required: true },
    errorDetail: { type: Object, required: true },
    requestedBy: { type: String, required: false },
    context: { type: Object, required: false },
    frequency: { type: Object, required: true, default: 1 }
  }, {
    timestamps: true
  });

  // This is necessary to avoid model compilation errors in watch mode
  // see https://mongoosejs.com/docs/api/connection.html#connection_Connection-deleteModel
  if (mongooseClient.modelNames().includes(modelName)) {
    (mongooseClient as any).deleteModel(modelName);
  }
  return mongooseClient.model<any>(modelName, schema);
}
