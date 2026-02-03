import { transModel } from "../../DB/model/trans.model.js";
import { UserModel } from "../../DB/model/user.model.js";

//check user
export const check = async (inputs) => {
  let { userId, amount } = inputs;
  const user = await UserModel.findById(userId);
  if (!user) {
    return { message: " user id false" };
  }
  if (amount <= 0) {
    return { message: "Amount must be greater than 0" };
  }
  return { user };
};

//deposit
export const deposit = async (inputs) => {
  let { userId, amount } = inputs;
  const result = await check(inputs);

  const user = result.user;

  //   Add amount to user.balance
  user.balance += amount;
  await user.save();

  let balanceAfter = user.balance;

  //Create transaction record
  const transaction = await transModel.create({
    userId,
    type: "deposit",
    amount,
    balanceAfter,
  });

  return {
    success: true,
    message: "Deposit successful",
    balanceAfter,
    transaction,
  };
};

//withdraw
export const withdraw = async (inputs) => {
  let { userId, amount } = inputs;

  const result = await check(inputs);

  const user = result.user;

  if (user.balance < amount) {
    return {
      message: `Insufficient balance. Current balance: ${user.balance}`,
    };
  }

  user.balance -= amount;
  await user.save();
  let balanceAfter = user.balance;

  //Create transaction record
  const transaction = await transModel.create({
    userId,
    type: "withdraw",
    amount,
    balanceAfter,
  });

  return {
    success: true,
    message: "withdraw successful",
    balanceAfter,
    transaction,
  };
};

//Balance
export const userBalance = async (id) => {
  const user = await UserModel.findById(id).select("name email");
  if (!user) {
    return { message: " user id false" };
  }
  return { success: true, balance: user.balance, user };
};

//allTransactions
export const allTransactions = async (userId) => {
  const userTransaction = await transModel
    .find({ userId })
    .populate([{ path: "userId" , select:"name email"}])
    .sort({ createdAt: -1 });
  return { success: true, userTransaction };
};
