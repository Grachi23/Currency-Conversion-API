const http = require("http");
const url = require("url");

const PORT = 2000;

const conversionRates = {
  usd: 1500,
  eur: 1700,
  cny: 2000,
};

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);

  // Check route and method
  if (req.method === "GET" && parsedUrl.pathname === "/convert") {
    const { amount, currency } = parsedUrl.query;

    // Validation
    if (!amount) {
      res.writeHead(400, { "Content-Type": "application/json" });
      return res.end(
        JSON.stringify({ error: "Missing amount parameter" })
      );
    }

    if (!currency) {
      res.writeHead(400, { "Content-Type": "application/json" });
      return res.end(
        JSON.stringify({ error: "Missing currency parameter" })
      );
    }

    const numericAmount = Number(amount);

    if (isNaN(numericAmount)) {
      res.writeHead(400, { "Content-Type": "application/json" });
      return res.end(
        JSON.stringify({ error: "Invalid amount. Must be a number" })
      );
    }

    if (!conversionRates[currency]) {
      res.writeHead(400, { "Content-Type": "application/json" });
      return res.end(
        JSON.stringify({ error: "Unsupported currency" })
      );
    }

    // Conversion
    const convertedAmount = numericAmount * conversionRates[currency];

    // Success response
    res.writeHead(200, { "Content-Type": "application/json" });

    return res.end(
      JSON.stringify({
        input: {
          amount: numericAmount,
          currency,
        },
        convertedAmount,
        unit: "RWF",
      })
    );
  }

  // Route not found
  res.writeHead(404, { "Content-Type": "application/json" });

  res.end(
    JSON.stringify({
      error: "Route not found",
    })
  );
});

server.listen(PORT, () => {
  console.log(`HTTP server running on port ${PORT}`);
});