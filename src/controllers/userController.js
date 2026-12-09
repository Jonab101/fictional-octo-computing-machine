export function getCurrentUser(req, res) {
  return res.status(200).json({
    success: true,
    message: 'Profile retrieved successfully',
    data: { user: req.safeUser },
  });
}
