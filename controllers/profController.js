const { genererMdp } = require("../utils/mdp");
const { genererPdfIdentification } = require("../utils/pdf");
const { isDate, isMail, isTel } = require("../utils/validation");
const bcrypt = require('bcryptjs');
const path = require('path'); const fs = require('fs');

class ProfController 
{
    constructor(profModel)
    {
        this.profModel = profModel;
    }
    async getAllprof(req, res)
    {
        try 
        {
            const rep = await this.profModel.getAll();
            res.json({
                error: false,
                profs: rep
            });
            return;
        } 
        catch (e) {
            console.log(e);
            
            res.json({
                    error: true,
                    message: "Un problème est survenue"
                });
                return;
        }
    }

    async getOneprof(req, res)
    {
        const {codeens} = req.params;
        const code = parseInt(codeens);
        if(isNaN(code))
        {
            res.json({
                    error: true,
                    message: "Cette prof n'existe pas"
                });
                return;
        }
        try 
        {
            const rep = await this.profModel.getOne(codeens);
            if(!rep)
            {
                res.json({
                    error: true,
                    message: "Cette prof n'existe pas"
                });
                return;
            }
            res.json({
                error: false,
                prof: rep
            });
            return;
        } 
        catch (e) {
            console.log(e);
            
            res.json({
                    error: true,
                    message: "Un problème est survenue"
                });
                return;
        }
    }

    async addOneprof(req, res)
    {
        const {nom, prenom, email, tel} = req.body;
        try 
        {
            if(!nom || !prenom || !email || !tel)
            {
                res.json({
                    error: true,
                    message: "Donnée manquantes"
                });
            }
            if(!isMail(email))
            {
                res.json({
                    error: true,
                    message: "Email invalide"
                });
            }
            if(!isTel(tel))
            {
                res.json({
                    error: true,
                    message: "Numero invalide"
                });
            }
            //gen mdp et inclurer dans pdf
            const mdp = genererMdp();
            const fileName = await genererPdfIdentification(nom, prenom, email, tel, mdp);

            const mdpp = await bcrypt.hash(mdp, 10);
            
            await this.profModel.addOne(nom, prenom, email, tel,mdpp, fileName);
            const rep = await this.profModel.getAll();

            rep.forEach(r => {
                delete r.mdp
            });
            res.json({
                error: false,
                message: "prof ajoutée avec succes",
                profs: rep
            });
            return;
        } 
        catch (e) {
            console.log(e);
            
            res.json({
                    error: true,
                    message: "Un problème est survenue"
                });
                return;
        }
    }

    async setOneprof(req, res)
    {
        const {nom, prenom, email, tel} = req.body;
        const {codeens} = req.params;
        try 
        {
            if(!nom || !prenom || !email || !tel || !codeens)
            {
                res.json({
                    error: true,
                    message: "Donnée manquantes"
                });
            }
            if(!isMail(email))
            {
                res.json({
                    error: true,
                    message: "Email invalide"
                });
            }
            if(!isTel(tel))
            {
                res.json({
                    error: true,
                    message: "Numero invalide"
                });
            }
            await this.profModel.setOne(codeens, nom, prenom , email, tel);
            const rep = await this.profModel.getAll();
            
            res.json({
                error: false,
                message: "prof modifiée avec succes",
                profs: rep
            });
            return;
        } 
        catch (e) {
            console.log(e);
            
            res.json({
                    error: true,
                    message: "Un problème est survenue"
                });
                return;
        }
    }

    async delOneprof(req, res)
    {
        const {codeens} = req.params;
        try 
        {
            if(!codeens)
            {
                res.json({
                    error: true,
                    message: "Donnée manquantes"
                });
            }
            
            await this.profModel.deleteOne(codeens);
            const rep = await this.profModel.getAll();
            
            res.json({
                error: false,
                message: "prof supprimée avec succes",
                profs: rep
            });
            return;
        } 
        catch (e) {
            console.log(e);
            
            res.json({
                    error: true,
                    message: "Un problème est survenue"
                });
                return;
        }
    }
    async getAccesprof(req, res) 
    { 
        try { // Le nom du fichier est passé en paramètre d'URL 
            const fileName = req.params.codeens; 
            const dir = path.join(__dirname, '..', 'public', 'identifiants', 'profs'); 
            const filePath = path.join(dir, fileName); 
            // Vérification que le fichier existe 
            if (!fs.existsSync(filePath)) { return res.status(404).send("Fichier introuvable"); } 
            // Envoi du fichier au client 
            res.download(filePath, fileName, (err) => { 
                if (err) 
                { 
                    console.error(err); res.status(500).send("Erreur lors du téléchargement"); 
                } 
            }); 
        } catch (error) 
        { 
            console.error(error); res.status(500).send("Erreur serveur"); 
        } 
    }

    async getDataDashboardAdmin(req, res)
    {
        const {userId, fonction} = req;
        
        try 
        {
            const rep = await this.profModel.getOne(Number(userId));
            if(!rep)
            {
                res.json({
                    error: true,
                    message: "Cette prof n'existe pas"
                });
                return;
            }
            res.json({
                error: false,
                prof: rep,
                fonction: fonction,
            });
            return;
        } 
        catch (e) {
            console.log(e);
            
            res.json({
                    error: true,
                    message: "Un problème est survenue"
                });
                return;
        }
    }
}

module.exports = {ProfController};