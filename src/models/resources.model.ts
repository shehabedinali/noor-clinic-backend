// resources-model.ts - A mongoose model
//
// See http://mongoosejs.com/docs/models.html
// for more of what you can do here.
import { Application } from '../declarations';
import { Model, Mongoose } from 'mongoose';

export default function (app: Application): Model<any> {
  const modelName = 'resources';
  const mongooseClient: Mongoose = app.get('mongooseClient');
  const { Schema } = mongooseClient;
  const schema = new Schema({
    service: { type: String, required: true },
    method: { type: String, enum:["find","get","create","update","patch","remove"], required: true},
    type: { type: String, enum:["public","private","limited"], required: true},
    status: { type: String, enum:["active","inactive","deprecated"], required: true},
    description: { type: String},
    ignoreExpiration: {type: Boolean, default: false},
  }, {
    timestamps: true
  });

  schema.index({ service: 1, method: 1}, { unique: true });
  schema.index({ service: 'text', method: 'text'});
  // This is necessary to avoid model compilation errors in watch mode
  // see https://mongoosejs.com/docs/api/connection.html#connection_Connection-deleteModel
  if (mongooseClient.modelNames().includes(modelName)) {
    (mongooseClient as any).deleteModel(modelName);
  }
  return mongooseClient.model<any>(modelName, schema);
}
