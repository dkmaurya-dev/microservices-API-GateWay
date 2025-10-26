const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const app = express();

// Proxy /orders to order service
app.use('/orders', createProxyMiddleware({
  target: 'http://localhost:3002',
  changeOrigin: true,
  logLevel: 'debug' , // This will show debug info in terminal
  pathRewrite: { '^/orders': '' }, // Optional, removes '/orders' before forwarding

}));
// Proxy /users to order service
app.use('/users', createProxyMiddleware({
  target: 'http://localhost:3001',
  changeOrigin: true,
  logLevel: 'debug' , // This will show debug info in terminal

}));
app.listen(3000, () => console.log('API Gateway running on port 3000'));
