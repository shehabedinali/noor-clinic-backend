// resource-groups-model.ts - A mongoose model
//
// See http://mongoosejs.com/docs/models.html
// for more of what you can do here.
import { Application } from '../declarations';
import { Model, Mongoose } from 'mongoose';

export default function (app: Application): Model<any> {
  const modelName = 'resourceGroups';
  const mongooseClient: Mongoose = app.get('mongooseClient');
  const { Schema } = mongooseClient;
  const schema = new Schema({
    name: { type: String, required: true, unique: true },
    code: { type: String, required: true, unique: true, uppercase: true, maxlength: 4 },
    description: { type: String },
    resources: [{ type: mongooseClient.Schema.Types.ObjectId, ref: "resources" }],
    restrictions: [{ type: mongooseClient.Schema.Types.ObjectId, ref: "restrictions" }],
    status: { type: String, enum: ["active", "inactive"], required: true },
  }, {
    timestamps: true
  });

  schema.index({ name: 'text', code: 'text' });

  // This is necessary to avoid model compilation errors in watch mode
  // see https://mongoosejs.com/docs/api/connection.html#connection_Connection-deleteModel
  if (mongooseClient.modelNames().includes(modelName)) {
    (mongooseClient as any).deleteModel(modelName);
  }
  return mongooseClient.model<any>(modelName, schema);
}
