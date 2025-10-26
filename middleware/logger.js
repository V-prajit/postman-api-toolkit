/**
 * Request Logger Middleware
 * Logs incoming requests with method, path, and response time
 */

const requestLogger = (req, res, next) => {
  const startTime = Date.now();

  // Log request
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);

  // Capture response
  res.on('finish', () => {
    const duration = Date.now() - startTime;
    const statusCode = res.statusCode;

    // Color-coded based on status
    let color = '\x1b[0m'; // default
    if (statusCode >= 500) color = '\x1b[31m'; // red
    else if (statusCode >= 400) color = '\x1b[33m'; // yellow
    else if (statusCode >= 300) color = '\x1b[36m'; // cyan
    else if (statusCode >= 200) color = '\x1b[32m'; // green

    console.log(
      `${color}[${new Date().toISOString()}] ${req.method} ${req.path} - ${statusCode} (${duration}ms)\x1b[0m`
    );
  });

  next();
};

module.exports = requestLogger;
