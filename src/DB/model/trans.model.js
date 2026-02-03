export const trans = [];

import mongoose from "mongoose";

const transSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "users",
    },
    type: {
      type: String,
      required: true,
      enum: ["deposit", "withdraw"],
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    balanceAfter: {
      type: Number,
      required: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true },
);

export const transModel =
  mongoose.model.trans || mongoose.model("trans", transSchema);
