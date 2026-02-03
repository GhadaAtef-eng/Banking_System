import { UserModel } from "../../DB/model/index.js";

export const profile = async (id) => {
  const user = await UserModel.findById(id).select("name email balance");
  return user;
};

