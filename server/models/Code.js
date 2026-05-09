const mongoose = require("mongoose");

const codeSchema =
  new mongoose.Schema({

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    language: {
      type: String,
      required: true,
    },

    code: {
      type: String,
      required: true,
    },

  }, {
    timestamps: true,
  });

module.exports =
  mongoose.model(
    "Code",
    codeSchema
  );