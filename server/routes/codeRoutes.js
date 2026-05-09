const express = require("express");

const router = express.Router();

const {
  saveCode,
  getUserCodes,
} = require(
  "../controllers/codeController"
);


// SAVE CODE ROUTE

router.post(
  "/save",
  saveCode
);


// GET USER CODES ROUTE

router.get(
  "/:userId",
  getUserCodes
);

module.exports = router;