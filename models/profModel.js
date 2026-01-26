class ProfModel 
{
    constructor(db) 
    {
        this.db = db;    
    }
    async getAll()
    {
        const [rows] = await this.db.query("select * from enseignants");
        return rows;
    }

    async getOne(idper)
    {
        const [rows] = await this.db.query("select * from enseignants where matriculeens = ?",[idper]);
        return rows[0];
    }

    async deleteOne(idper)
    {
        await this.db.query("delete from enseignants where matriculeens = ?",[idper]);
    }

    async setOne(id, nom, prenom, email, tel)
    {
        await this.db.query(`update enseignants set nomens=?, prenomens=?, email=?, telens=? where matriculeens =?`,
            [nom, prenom, email, tel,id]
        );
    }

    async addOne(nom, prenom, email, tel, mdp,f)
    {
        const [rows] = await this.db.query(`INSERT INTO enseignants(nomens, prenomens, email, telens, mdp, acces) values (?,?,?,?,?,?)`,
            [nom, prenom, email, tel, mdp,f]
        );
        //return rows.insertId;
        
    }

}

module.exports = {ProfModel};