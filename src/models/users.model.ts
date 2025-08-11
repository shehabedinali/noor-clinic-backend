// users-model.ts - A mongoose model
//
// See http://mongoosejs.com/docs/models.html
// for more of what you can do here.
import { Application } from '../declarations';
import mongoose, { Model, Mongoose } from 'mongoose';

const AutoIncrement = require('mongoose-sequence')(mongoose);

export default function (app: Application): Model<any> {
  const modelName = 'users';
  const mongooseClient: Mongoose = app.get('mongooseClient');
  const schema = new mongooseClient.Schema({
    referenceNumber: { type: Number, unique: true },
    firstName: { type: String },
    lastName: { type: String },
    photo: { type: String },
    telegramUsername: { type: String, unique: true, lowercase: true, sparse: true  },
    telegramChatId: { type: String },
    status: { type: String, enum: ["incomplete", "active", "inactive"], required: true, default:"incomplete" },
    email: { type: String, lowercase: true},
    credential: { type: mongooseClient.Schema.Types.ObjectId, ref: "credentials", unique: true, required: true },
    company: {type: mongooseClient.Schema.Types.ObjectId, ref:"companies", require:true} 
  }, {
    timestamps: true
  });

  schema.index({ email: 'text' })
  schema.index({ email: 1},
    {
      unique: true,
      partialFilterExpression: {
        email: { $exists: true, $ne: "" }
      }
    }
  )

  schema.plugin(AutoIncrement, { id: "users", inc_field: 'referenceNumber' })

  // This is necessary to avoid model compilation errors in watch mode
  // see https://mongoosejs.com/docs/api/connection.html#connection_Connection-deleteModel
  if (mongooseClient.modelNames().includes(modelName)) {
    (mongooseClient as any).deleteModel(modelName);
  }
  return mongooseClient.model<any>(modelName, schema);
}
