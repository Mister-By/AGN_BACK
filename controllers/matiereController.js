class MatiereController
{
    constructor(matiereModel)
    {
        this.matiereModel = matiereModel;
    }
    async getAllmatiere(req, res)
    {
        try 
        {
            const rep = await this.matiereModel.getAll();
            res.json({
                error: false,
                matieres: rep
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

    async getOnematiere(req, res)
    {
        const {codemat} = req.params;
        const code = parseInt(codemat);
        if(isNaN(code) || !code)
        {
            res.json({
                    error: true,
                    message: "Cette matiere n'existe pas"
                });
                return;
        }
        try 
        {
            const rep = await this.matiereModel.getOne(codemat);
            if(!rep)
            {
                res.json({
                    error: true,
                    message: "Cette matiere n'existe pas"
                });
                return;
            }
            res.json({
                error: false,
                matiere: rep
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

    async addOnematiere(req, res)
    {
        const {lib, credit} = req.body;
        const {codecl} = req.params;
        try 
        {
            if(!lib || ! credit || !codecl)
            {
                res.json({
                    error: true,
                    message: "Donnée manquantes"
                });
                return;
            }
            if(Number(credit) <= 0 || isNaN(Number(credit)))
            {
                
                
                res.json({
                    error: true,
                    message: "Crédit invalide"
                });
                return;
            }
            await this.matiereModel.addOne(lib,credit, codecl);
            const rep = await this.matiereModel.getAll();
            
            res.json({
                error: false,
                message: "matiere ajoutée avec succes",
                matieres: rep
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

    async setOnematiere(req, res)
    {
        const {lib, credit} = req.body;
        const {codemat, codecl} = req.params;
        try 
        {
            if(!lib || !codemat || !credit || !codecl)
            {
                res.json({
                    error: true,
                    message: "Donnée manquantes"
                });
            }

            if(Number(credit) <= 0 || isNaN(Number(credit)))
            {
                
                
                res.json({
                    error: true,
                    message: "Crédit invalide"
                });
                return;
            }
            
            await this.matiereModel.setOne(codemat, lib, credit, codecl);
            const rep = await this.matiereModel.getAll();
            
            res.json({
                error: false,
                message: "matiere modifiée avec succes",
                matieres: rep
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

    async delOnematiere(req, res)
    {
        const {codecl, codemat} = req.params;
        try 
        {
            if(!codecl || ! codemat)
            {
                res.json({
                    error: true,
                    message: "Donnée manquantes"
                });
            }
            
            await this.matiereModel.deleteOne(codecl, codemat);
            const rep = await this.matiereModel.getAll();
            
            res.json({
                error: false,
                message: "matiere supprimée avec succes",
                matieres: rep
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

module.exports = {MatiereController};