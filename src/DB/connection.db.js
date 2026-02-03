import mongoose from "mongoose";
import { DB_URI } from "../../config/config.service.js";
import { UserModel } from "./model/user.model.js";

export const authenticationDB = async () => {
  try {
    const databaseConnectionResult = await mongoose.connect(DB_URI, {
      serverSelectionTimeoutMS: 2000,
    });

    await UserModel.syncIndexes();

    console.log(`DB Connected Successfully`);
  } catch (error) {
    console.log(`Fail to connect to DB `, error);
  }
};
