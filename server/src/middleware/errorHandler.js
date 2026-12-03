/**
 * Handles unmatched routes with a clean 404 JSON response.
 */
export function notFoundHandler(req, res) {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}

/**
 * Centralized Express error handler including MySQL duplicate-entry and connection errors.
 */
export function errorHandler(err, _req, res, _next) {
  if (err?.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({
      success: false,
      message: 'A student with this Student ID or email already exists.',
    });
  }

  if (err?.message?.includes('Database credentials are not configured')) {
    return res.status(503).json({
      success: false,
      message: err.message,
    });
  }

  console.error('[API Error]', err);
  return res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error.',
  });
}
