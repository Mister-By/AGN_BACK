const { UserController } = require("./userController");

class AdminController extends UserController
{
    constructor(adminModel)
    {
        super();
        this.adminModel = adminModel;
    }

    async getDataDashboardAdmin(req, res)
    {
        const {userId, fonction} = req;
        try 
        {
            if(!userId || !fonction)
            {
                res.json({"connect": false, "message":"Veuiller vous reconnecter"});
                return;
            }

            const rep = await this.adminModel.getDataDashBd(userId);
            console.log(rep);
            
            res.json({
                nom: rep[4][0].nom,
                prenom : rep[4][0].prenom,
                fonction,
                nbr_periode: rep[0][0].nbr_periode,
                nbr_matiere: rep[1][0].nbr_matiere,
                nbr_classe: rep[2][0].nbr_classe,
                nbr_prof: rep[3][0].nbr_prof,
            });
            return;
        } 
        catch (e) 
        {
            console.log(e);
            res.json({
                error: true,
                "message": "Une erreur c'est produite"
            });
            
        }
    }
}

module.exports = {AdminController};