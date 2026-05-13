const express = require("express");

const app = express();
const PORT = 2000;

const conversionRates = {
  usd: 1500,
  eur: 1700,
  cny: 2000,
};

// Validation Middleware
function validateConversion(req, res, next) {
  const { amount, currency } = req.query;

  // Check amount
  if (!amount) {
    return res.status(400).json({
      error: "Missing amount parameter",
    });
  }

  // Check currency
  if (!currency) {
    return res.status(400).json({
      error: "Missing currency parameter",
    });
  }

  // Validate number
  const numericAmount = Number(amount);

  if (isNaN(numericAmount)) {
    return res.status(400).json({
      error: "Invalid amount. Must be a number",
    });
  }

  // Validate currency
  if (!conversionRates[currency]) {
    return res.status(400).json({
      error: "Unsupported currency",
    });
  }

  // Store parsed value
  req.numericAmount = numericAmount;

  next();
}

// Route
app.get("/convert", validateConversion, (req, res) => {
  const { currency } = req.query;
  const amount = req.numericAmount;

  const convertedAmount = amount * conversionRates[currency];

  res.status(200).json({
    input: {
      amount,
      currency,
    },
    convertedAmount,
    unit: "RWF",
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Express server running on port ${PORT}`);
});