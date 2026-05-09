const express = require("express");

const router = express.Router();

const {
  convertCode,
} = require(
  "../controllers/converterController"
);


// CONVERT CODE ROUTE

router.post(
  "/convert",
  convertCode
);

module.exports = router;