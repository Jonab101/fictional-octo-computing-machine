export function notFoundHandler(req, res) {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    errors: [{ path: req.originalUrl, message: 'No route matches this request' }],
  });
}
