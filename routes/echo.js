const express = require('express');
const router = express.Router();

/**
 * GET /echo
 * Echoes back request details (useful for debugging)
 */
router.get('/', (req, res) => {
  res.json({
    message: 'Echo endpoint - send a POST request to see your data',
    hint: 'POST /echo with JSON body'
  });
});

/**
 * POST /echo
 * Echoes back the request body, headers, and metadata
 */
router.post('/', (req, res) => {
  res.json({
    receivedAt: new Date().toISOString(),
    method: req.method,
    path: req.path,
    query: req.query,
    headers: req.headers,
    body: req.body,
    ip: req.ip
  });
});

/**
 * PUT /echo
 * Echoes back PUT requests
 */
router.put('/', (req, res) => {
  res.json({
    receivedAt: new Date().toISOString(),
    method: req.method,
    path: req.path,
    body: req.body
  });
});

/**
 * DELETE /echo
 * Echoes back DELETE requests
 */
router.delete('/', (req, res) => {
  res.json({
    receivedAt: new Date().toISOString(),
    method: req.method,
    path: req.path,
    message: 'DELETE request received'
  });
});

module.exports = router;
