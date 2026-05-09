const Code = require("../models/Code");


// SAVE CODE

const saveCode = async (
  req,
  res
) => {

  try {

    const {
      userId,
      language,
      code,
    } = req.body;

    const savedCode =
      await Code.create({

        userId,

        language,

        code,

      });

    res.status(201).json({

      message:
        "Code saved successfully",

      savedCode,

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      message:
        "Server Error",

    });

  }
};


// GET USER SAVED CODES

const getUserCodes = async (
  req,
  res
) => {

  try {

    const { userId } =
      req.params;

    const codes =
      await Code.find({
        userId,
      }).sort({
        createdAt: -1,
      });

    res.status(200).json(
      codes
    );

  } catch (error) {

    console.log(error);

    res.status(500).json({

      message:
        "Server Error",

    });

  }
};

module.exports = {
  saveCode,
  getUserCodes,
};