const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  console.log(`Auth Middleware: Method=${req.method} Path=${req.path} Token=${token ? 'Present' : 'Missing'}`);
  
  if (!token || token === 'null' || token === 'undefined') {
    console.log('Auth Middleware: Rejecting due to missing/invalid token string');
    return res.status(401).json({ message: 'No valid token, authorization denied' });
  }

  try {
    const secret = process.env.JWT_SECRET || 'supersecretvibeblog2026';
    const decoded = jwt.verify(token, secret);
    req.user = decoded;
    console.log('Auth Middleware: Verification Successful');
    next();
  } catch (err) {
    console.error('Auth Middleware: JWT Verification Error:', err.message);
    res.status(401).json({ message: 'Token is not valid' });
  }
};
