const { isDate } = require("../utils/validation");

class PeriodeController
{
    constructor(periodeModel)
    {
        this.periodeModel = periodeModel;
    }
    async getAllPeriode(req, res)
    {
        try 
        {
            const rep = await this.periodeModel.getAll();
            res.json({
                error: false,
                periodes: rep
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

    async getOnePeriode(req, res)
    {
        const {codeper} = req.params;
        const code = parseInt(codeper);
        if(isNaN(code))
        {
            res.json({
                    error: true,
                    message: "Cette periode n'existe pas"
                });
                return;
        }
        try 
        {
            const rep = await this.periodeModel.getOne(codeper);
            if(!rep)
            {
                res.json({
                    error: true,
                    message: "Cette periode n'existe pas"
                });
                return;
            }
            res.json({
                error: false,
                periode: rep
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

    async addOnePeriode(req, res)
    {
        const {lib, debut, fin} = req.body;
        try 
        {
            if(!lib || lib.trim()==="" || !debut || !fin)
            {
                res.json({
                    error: true,
                    message: "Donnée manquantes"
                });
            }
            if(!isDate(debut) || !isDate(fin))
            {
                res.json({
                    error: true,
                    message: "Date invalide"
                });
            }
            await this.periodeModel.addOne(lib, debut, fin);
            const rep = await this.periodeModel.getAll();
            
            res.json({
                error: false,
                message: "Periode ajoutée avec succes",
                periodes: rep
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

    async setOnePeriode(req, res)
    {
        const {lib, debut, fin} = req.body;
        const {codeper} = req.params;
        try 
        {
            if(!lib || !debut || !fin || !codeper)
            {
                res.json({
                    error: true,
                    message: "Donnée manquantes"
                });
            }
            if(!isDate(debut) || !isDate(fin))
            {
                res.json({
                    error: true,
                    message: "Date invalide"
                });
            }
            await this.periodeModel.setOne(codeper, lib, debut, fin);
            const rep = await this.periodeModel.getAll();
            
            res.json({
                error: false,
                message: "Periode modifiée avec succes",
                periodes: rep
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

    async delOnePeriode(req, res)
    {
        const {codeper} = req.params;
        console.log("req recu");
        
        try 
        {
            if(!codeper)
            {
                res.json({
                    error: true,
                    message: "Donnée manquantes"
                });
            }
            
            await this.periodeModel.deleteOne(codeper);
            const rep = await this.periodeModel.getAll();
            
            res.json({
                error: false,
                message: "Periode supprimée avec succes",
                periodes: rep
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

module.exports = {PeriodeController};