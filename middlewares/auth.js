const jwt = require('jsonwebtoken');
require('dotenv').config();

module.exports = function auth(req, res, next)
{
    const authHeader = req.headers.authorization;

    if(!authHeader)
    {
        return res.status(401).json({
            connect: false,
            message: "Token manquant"
        });
    }

    const token = authHeader.split(' ')[1]; // Bearer TOKEN

    try
    {
        const decoded = jwt.verify(token, process.env.TOKEN_KEY);
        req.userId = decoded.idUser;
        req.fonction = decoded.fonction;
        next();
    }
    catch(e)
    {
        return res.status(401).json({
            connect: false,
            message: "Token invalide"
        });
    }
};
