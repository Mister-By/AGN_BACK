const { UserModel } = require("./userModel");

class AdminModel extends UserModel
{
    constructor(db)
    {
        super(db);
    }

    async getDataDashBd(idAd)
    {
        const [rows] = await this.db.query(`
            SELECT count(*) as nbr_periode from periodes;
            SELECT count(*) as nbr_matiere from matieres;
            SELECT count(*) as nbr_classe from classes;
            SELECT count(*) as nbr_prof from enseignants;
            SELECT nom, prenom from admins where matriculeAd = ?;`
            , [idAd]
        );
        return rows;
    }
}

module.exports = {AdminModel};