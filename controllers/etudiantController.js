const path = require('path');
const fs = require('fs');
const bcrypt = require('bcryptjs');
const { UserController } = require("./userController");
const { genererMdp } = require('../utils/mdp');
const { genererPdfIdentification } = require('../utils/pdf');


class EtudiantController extends UserController
{
    constructor(etudiantModel)
    {
        super();
        this.etudiantModel = etudiantModel;
    }
    async getAlletudiant(req, res)
    {
        try 
        {
            const rep = await this.etudiantModel.getAll();
            res.json({
                error: false,
                etudiants: rep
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

    async getOneetudiant(req, res)
    {
        const {codecl} = req.params;
        const code = parseInt(codecl);
        if(isNaN(code))
        {
            res.json({
                    error: true,
                    message: "Cet etudiant n'existe pas"
                });
                return;
        }
        try 
        {
            const rep = await this.etudiantModel.getOne(codecl);
            if(!rep)
            {
                res.json({
                    error: true,
                    message: "Cette etudiant n'existe pas"
                });
                return;
            }
            res.json({
                error: false,
                etudiant: rep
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

    async addoneetudiant(req, res)
    {
        
        const {codecl} = req.params;
        const {nom, prenom, matricule, email, email_parent} = req.body;
        const {photo} = req;
        
        try 
        {
            if(!codecl || !nom || ! prenom || ! email || ! email_parent || ! photo || !matricule)
            {
                res.json({
                    error: true,
                    message: "Donnée manquantes"
                });
                console.log(req.body);
                
                return
            }
            if((await this.etudiantModel.existMatricule(matricule)) === true)
            {
                res.json({
                    error: true,
                    message: "Le matricule existe deja"
                });
                return;
            }
            const mdp = genererMdp();
            const acces = await genererPdfIdentification(nom, prenom, email,null, mdp, "Etudiant");
            await this.etudiantModel.addOne(nom, prenom,matricule, email, (await bcrypt.hash(mdp,10)), email_parent, photo, codecl,acces);
            const rep = await this.etudiantModel.getAll();
            
            res.json({
                error: false,
                message: "etudiant ajoutée avec succes",
                etudiants: rep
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

    async setoneetudiant(req, res) {
  const { matriculet } = req.params;
  console.log(req.body);
  const { nom, prenom, email, email_parent, codecl } = req.body;
  const {photo} = req;
  try {

    if (!matriculet || !nom || !prenom || !email || !email_parent || !codecl) {
      return res.json({ error: true, message: "Données manquantes" });
    }

    await this.etudiantModel.setOne(
      matriculet,
      nom,
      prenom,
      email,
      email_parent,
      photo,
      codecl
    ) 

    const rep = await this.etudiantModel.getAll();
    res.json({ error: false, etudiants: rep });
  } catch (e) {
    console.log(e);
    res.json({ error: true, message: "Erreur serveur" });
  }
}

async setInsoneetudiant(req, res) {
  const { matriculet } = req.params;
  console.log("fetch");
  
  const { nom, prenom, email, email_parent, codecl } = req.body;
  const {photo} = req;
  try {

    if (!matriculet || !nom || !prenom || !email || !email_parent || !codecl) {
      return res.json({ error: true, message: "Données manquantes" });
    }
    

    await this.etudiantModel.setInsOne(
      matriculet,
      nom,
      prenom,
      email,
      email_parent,
      photo,
      codecl
    ) 

    const rep = await this.etudiantModel.getAll();
    res.json({ error: false, etudiants: rep });
  } catch (e) {
    console.log(e);
    res.json({ error: true, message: "Erreur serveur" });
  }
}

async delInsoneetudiant(req, res) {
  const { numins } = req.params;
  console.log("fetch");
  
  try {

    if (!numins) {
      return res.json({ error: true, message: "Données manquantes" });
    }
    

    await this.etudiantModel.deleteOne(numins)

    const rep = await this.etudiantModel.getAll();
    res.json({ error: false, etudiants: rep });
  } catch (e) {
    console.log(e);
    res.json({ error: true, message: "Erreur serveur" });
  }
}

async getAccesEtu(req, res) 
    { 
        try { // Le nom du fichier est passé en paramètre d'URL 
            const fileName = req.params.acces; 
            const dir = path.join(__dirname, '..', 'public', 'identifiants', 'etudiants'); 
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

async invalider(req, res)
    {
      const { numins } = req.params;
  console.log("fetch");
  
  try {

    if (!numins) {
      return res.json({ error: true, message: "Données manquantes" });
    }
    

    await this.etudiantModel.inval(numins)

    const rep = await this.etudiantModel.getAll();
    res.json({ error: false, etudiants: rep });
  } catch (e) {
    console.log(e);
    res.json({ error: true, message: "Erreur serveur" });
  }
    }

    async getDataDashboardAdmin(req, res)
    {

    }

}

module.exports = {EtudiantController};