const convertCode = async (
  req,
  res
) => {

  try {

    const {
      sourceLanguage,
      targetLanguage,
      code,
    } = req.body;

    let convertedCode =
      "";

    // PYTHON → JAVASCRIPT

    if (
      sourceLanguage ===
        "Python" &&
      targetLanguage ===
        "JavaScript"
    ) {

      convertedCode =
`console.log("Converted from Python");

${code
  .replace(
    /print/g,
    "console.log"
  )
}`;
    }

    // JAVASCRIPT → PYTHON

    else if (
      sourceLanguage ===
        "JavaScript" &&
      targetLanguage ===
        "Python"
    ) {

      convertedCode =
`print("Converted from JavaScript")

${code
  .replace(
    /console\\.log/g,
    "print"
  )
}`;
    }

    // DEFAULT RESPONSE

    else {

      convertedCode =
`// AI Converted ${sourceLanguage} → ${targetLanguage}

${code}

/*
Conversion logic for this language pair
will be enhanced using AI models.
*/`;
    }

    res.status(200).json({

      convertedCode,

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      message:
        "Conversion Failed",

    });

  }
};

module.exports = {
  convertCode,
};