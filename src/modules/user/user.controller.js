import { Router } from "express";
import { profile } from "./user.service.js";
const router = Router();


// get by id
router.get("/:userId", async (req, res, next) => {
  const user = await profile(req.params.userId);
  return res.status(200).json({
    message: "User Profile",
    user,
  });
});

export default router;
