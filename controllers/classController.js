const { isDate } = require("../utils/validation");

class ClasseController
{
    constructor(classeModel)
    {
        this.classeModel = classeModel;
    }
    async getAllclasse(req, res)
    {
        try 
        {
            const rep = await this.classeModel.getAll();
            res.json({
                error: false,
                classes: rep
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

    async getOneclasse(req, res)
    {
        const {codecl} = req.params;
        const code = parseInt(codecl);
        if(isNaN(code))
        {
            res.json({
                    error: true,
                    message: "Cette classe n'existe pas"
                });
                return;
        }
        try 
        {
            const rep = await this.classeModel.getOne(codecl);
            if(!rep)
            {
                res.json({
                    error: true,
                    message: "Cette classe n'existe pas"
                });
                return;
            }
            res.json({
                error: false,
                classe: rep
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

    async addOneclasse(req, res)
    {
        const {lib} = req.body;
        try 
        {
            if(!lib)
            {
                res.json({
                    error: true,
                    message: "Donnée manquantes"
                });
            }
            await this.classeModel.addOne(lib);
            const rep = await this.classeModel.getAll();
            
            res.json({
                error: false,
                message: "classe ajoutée avec succes",
                classes: rep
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

    async setOneclasse(req, res)
    {
        const {lib} = req.body;
        const {codecl} = req.params;
        try 
        {
            if(!lib || !codecl)
            {
                res.json({
                    error: true,
                    message: "Donnée manquantes"
                });
            }
            
            await this.classeModel.setOne(codecl, lib);
            const rep = await this.classeModel.getAll();
            
            res.json({
                error: false,
                message: "classe modifiée avec succes",
                classes: rep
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

    async delOneclasse(req, res)
    {
        const {codecl} = req.params;
        try 
        {
            if(!codecl)
            {
                res.json({
                    error: true,
                    message: "Donnée manquantes"
                });
            }
            
            await this.classeModel.deleteOne(codecl);
            const rep = await this.classeModel.getAll();
            
            res.json({
                error: false,
                message: "classe supprimée avec succes",
                classes: rep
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

module.exports = {ClasseController};