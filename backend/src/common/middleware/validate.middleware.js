const AppError = require("../errors/AppError");

function validate(schema) {
  return (req, res, next) => {
    const result = schema.safeParse({
      body: req.body,
      params: req.params,
      query: req.query
    });

    if (!result.success) {
      return next(new AppError("Validation failed", 400, result.error.flatten()));
    }

    req.body = result.data.body;
    req.params = result.data.params;
    next();
  };
}

module.exports = validate;
