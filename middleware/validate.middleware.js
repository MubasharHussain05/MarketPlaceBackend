export const validateBody = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ 
      error: "Validation failed",
      details: result.error?.errors?.map(e => ({ field: e.path[0], message: e.message })) || []
    });
  }
  req.body = result.data;
  next();
};
