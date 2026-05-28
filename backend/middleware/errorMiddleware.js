const errorHandler = (err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      success: false,
      message:
        'Invalid JSON request body. Send raw JSON with Content-Type: application/json and do not double-stringify the payload.',
    });
  }

  res.status(500).json({
    success: false,
    message: err.message,
  });
};

module.exports = errorHandler;