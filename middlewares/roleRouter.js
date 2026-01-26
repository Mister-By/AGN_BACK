const handleRole = (roles = []) => {
  return (req, res, next) => {
    if (!roles.includes(req.fonction)) {
      return res.status(403).json({
        error: true,
        message: "Accès interdit"
      });
    }
    next();
  };
};

module.exports = {handleRole};
