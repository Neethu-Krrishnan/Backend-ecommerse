
const fs = require("fs");
const path = require("path");

const getRecommendations = (req, res) => {
  try {
    const filePath = path.join(
      __dirname,
      "../data/user_recommendations.csv"
    );

    const csvData = fs.readFileSync(filePath, "utf8").trim();
    const rows = csvData.split(/\r?\n/);

    const headers = rows[0].split("\t").map(value => value.replace(/"/g, ""));

    const products = rows.slice(1).map((row) => {
      const values = row.split("\t").map(value => value.replace(/"/g, ""));
      const product = {};

      headers.forEach((header, index) => {
  if (header !== "Product Name") {
    product[header] = values[index];
  }
});

      return product;
    });

    res.status(200).json({
      success: true,
      message: "Recommended products fetched successfully",
      recommendations: products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch recommendations",
      error: error.message,
    });
  }
};

module.exports = { getRecommendations };
