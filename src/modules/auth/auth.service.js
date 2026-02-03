import { UserModel } from "../../DB/model/user.model.js";


//signup new email
export const signup = async (inputs) => {
  const findUser = await UserModel.findOne({ email: inputs.email });
  if (findUser) {
    throw new Error("Email exist", { cause: { status: 409 } });
  }
  const users = await UserModel.create([inputs]);
  await users.save();
  return { message: "Done", users };
};


//login
export const login = async (inputs) => {
  // let { name, email } = req.body;
  const user = await UserModel.findOne({
    email: inputs.email,
    password: inputs.password,
  });
  if (!user) {
    throw new Error("user not found", { cause: { status: 404 } });
  }
  return {
    user,
  };
};
