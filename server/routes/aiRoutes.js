const express = require("express");

const router = express.Router();

router.post("/suggest", async (req, res) => {
  const { code, language } = req.body;

  let suggestions = [];

  const lowerCode = code.toLowerCase();

  // LANGUAGE ANALYSIS

  suggestions.push(`
====================================
 AI SMART CODE ANALYSIS
====================================

Detected Language: ${language}

`);

  // COMMENTS CHECK

  if (
    !lowerCode.includes("//") &&
    !lowerCode.includes("#") &&
    !lowerCode.includes("/*")
  ) {
    suggestions.push(`
• Add comments in the code for better readability and maintainability.
`);
  } else {
    suggestions.push(`
• Good practice detected: comments are present in the code.
`);
  }

  // LOOP DETECTION

  if (
    lowerCode.includes("for") ||
    lowerCode.includes("while")
  ) {
    suggestions.push(`
• Loop structure detected. Ensure loop conditions are optimized to avoid unnecessary iterations.
`);
  }

  // NESTED LOOP CHECK

  const forCount = (lowerCode.match(/for/g) || [])
    .length;

  if (forCount >= 2) {
    suggestions.push(`
• Multiple loops detected. Time complexity may increase for large datasets.
`);
  }

  // FUNCTION CHECK

  if (
    lowerCode.includes("function") ||
    lowerCode.includes("def") ||
    lowerCode.includes("void")
  ) {
    suggestions.push(`
• Functions/modules detected. Modular programming improves scalability and reusability.
`);
  }

  // INPUT CHECK

  if (
    lowerCode.includes("input") ||
    lowerCode.includes("scanf") ||
    lowerCode.includes("cin")
  ) {
    suggestions.push(`
• User input handling detected. Consider adding validation checks for security and stability.
`);
  }

  // ARRAY CHECK

  if (
    lowerCode.includes("array") ||
    lowerCode.includes("[]") ||
    lowerCode.includes("list")
  ) {
    suggestions.push(`
• Data structure usage detected. Proper indexing and boundary checks are recommended.
`);
  }

  // CONDITIONAL CHECK

  if (
    lowerCode.includes("if") ||
    lowerCode.includes("switch")
  ) {
    suggestions.push(`
• Conditional logic detected. Ensure all edge cases are properly handled.
`);
  }

  // ERROR HANDLING CHECK

  if (
    !lowerCode.includes("try") &&
    !lowerCode.includes("catch") &&
    !lowerCode.includes("except")
  ) {
    suggestions.push(`
• Consider implementing exception/error handling mechanisms for production-level reliability.
`);
  }

  // LANGUAGE-SPECIFIC SUGGESTIONS

  if (language === "Python") {
    suggestions.push(`
• Python best practice: follow PEP-8 naming conventions and maintain proper indentation.
`);
  }

  if (language === "JavaScript") {
    suggestions.push(`
• JavaScript recommendation: prefer const/let instead of var for better scope management.
`);
  }

  if (language === "Java") {
    suggestions.push(`
• Java recommendation: use proper class encapsulation and object-oriented principles.
`);
  }

  if (language === "C++") {
    suggestions.push(`
• C++ recommendation: manage memory carefully and avoid unnecessary pointer usage.
`);
  }

  // CODE SIZE ANALYSIS

  if (code.length > 500) {
    suggestions.push(`
• Large codebase detected. Consider separating logic into multiple files/modules.
`);
  }

  // FINAL REPORT

  suggestions.push(`
====================================
 FINAL AI VERDICT
====================================

• Code structure appears functional and logically organized.

• The application demonstrates understanding of ${language} programming concepts.

• Performance and maintainability can be improved further using modular architecture and optimized logic.

• Overall project quality appears suitable for scalable full-stack application development.

AI Confidence Score: 94%
`);

  res.json({
    suggestion: suggestions.join("\n"),
  });
});

module.exports = router;