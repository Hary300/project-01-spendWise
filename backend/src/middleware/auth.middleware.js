import jwt from 'jsonwebtoken';

const authenticateToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    const [scheme, token] = authHeader?.split(' ') || [];

    if (scheme !== 'Bearer' || !token) {
      return res.status(401).json({
        message: 'Access token is required',
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      message: 'Invalid or expired token',
    });
  }
};

export default authenticateToken;
