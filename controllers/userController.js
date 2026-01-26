const bcrypt = require("bcryptjs");
const jwt = require('jsonwebtoken');
require('dotenv').config();
const { isMail } = require("../utils/validation");

class UserController
{
    constructor(userModel)
    {
        this.userModel = userModel;
    }

    async connectUser(req, res)
    {
        const {email, mdp, fonction} = req.body;
        console.log(req.body);
        
        try 
        {
            if(!email || !mdp || !fonction)
            {
                res.json({
                    error: true,
                    message: "Données Manquante"
                });
                return;
            }
            if(! ["admins", "enseignants", "personnels", "etudiants"].includes(fonction))
            {
                res.json({
                    error: true,
                    message: "Option invalide"
                });
                return;
            }
            if(!isMail(email) || typeof email !== "string")
            {
                res.json({
                    error: true,
                    message: "Email invalide"
                });
                return;
            }
            const rep = await this.userModel.getUser(fonction, email);
            if(!rep || rep==null)
            {
                res.json({
                    error: true,
                    message: "Email ou mot de passe incorrect"
                });
                return;
            }
            const match = await bcrypt.compare(mdp, rep.mdp)
            if(match == false)
            {
                res.json({
                    error: true,
                    message: "mot de passe incorrect"
                });
                return;
            }
            else
            {
                const ids = rep.matriculeAd || rep.matriculeEt ||rep. matriculeEns ||rep.matriculePers ;
                
                res.json({
                    error: false,
                    nom: rep.nom,
                    prenom: rep.prenom,
                    fonction,
                    token: jwt.sign({idUser: ids, fonction: fonction},
                        process.env.TOKEN_KEY, {expiresIn: "12H"}
                    )
                });
                return;
            }

        } 
        catch (e) 
        {
            console.log(e);
            
            res.json({
                    error: true,
                    message: "Un problème est survenue"
                });
                return;
        }
    }

    checkConnect(req, res)
    {
        const authHeader = req.headers.authorization;
        
            if(!authHeader)
            {
                return res.status(401).json({
                    error: true,
                    message: "Token manquant"
                });
            }
        
            const token = authHeader.split(' ')[1]; // Bearer TOKEN
        
            try
            {
                const decoded = jwt.verify(token, process.env.TOKEN_KEY);
                if(decoded.idUser)
                {
                    res.json({
                        connect: true
                    });
                }
                else
                {
                    res.json({
                        connect: false
                    });
                }
            }
            catch(e)
            {
                console.log(e);
                
                res.json({
                        connect: false
                    });
            }
    }
    
}

module.exports = {UserController}