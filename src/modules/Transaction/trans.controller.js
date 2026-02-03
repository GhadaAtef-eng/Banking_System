import { Router } from "express";
import { allTransactions, deposit, userBalance, withdraw } from "./trans.service.js";
const router = Router();

//deposit
router.post("/deposit", async (req, res) => {
  const Transaction = await deposit(req.body);
  return res.status(201).json(Transaction);
});

//withdraw
router.post("/withdraw", async (req, res) => {
  const Withdraw = await withdraw(req.body);
  return res.status(201).json(Withdraw);
});

// get balance by id
router.get("/balance/:userId", async (req, res, next) => {
  const user = await userBalance(req.params.userId);
  return res.status(200).json({
    message: "User Balance",
    user,
  });
});

// get transaction by id
router.get("/transaction/:userId", async (req, res, next) => {
  const user = await allTransactions(req.params.userId);
  return res.status(200).json({
    message: "User All Transactions",
    user,
  });
});

export default router;
