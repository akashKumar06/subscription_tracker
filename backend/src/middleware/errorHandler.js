export const notFound = (req, res) => {
  res.status(404).json({ message: "Route not found" });
};

export const errorHandler = (err, req, res, next) => {
  console.error(err);

  // Malformed MongoDB ObjectId → client error, not server error
  if (err.name === "CastError") {
    return res.status(400).json({ message: "Invalid resource id" });
  }

  res.status(err.status || 500).json({
    message: err.message || "Internal server error",
  });
};
