export const users = [];

import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      minLength: [3, "Min char is 3"],
      maxLength: [20, "Max char is 20"],
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      match: [/^[\w\-\.]+@([\w-]+\.)+[\w-]{2,}$/],
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      select: false,
    },
    balance: {
      type: Number,
      default: 0,
    },
  },
  {
    collection: "users",
    strict: true,
    timestamps: true,
    validateBeforeSave: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);



export const UserModel =
  mongoose.model.users || mongoose.model("users", userSchema);
