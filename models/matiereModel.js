class MatiereModel 
{
    constructor(db) 
    {
        this.db = db;    
    }
    async getAll()
    {
        const [rows] = await this.db.query(`select * from matieres as m join classematiere as c 
            on m.codemat = c.codemat 
        `);
        return rows;
    }

    async getOne(idper)
    {
        const [rows] = await this.db.query("select * from matieres where codemat = ?",[idper]);
        return rows[0];
    }

    async deleteOne(idper,cmat)
    {
        await this.db.query(`delete from classematiere where codecl = ? and codemat=?;
                            delete from matieres where codemat=?;
            `,[idper, cmat, cmat]
        );
    }

    async setOne(id, lib, credit, codecl)
    {
        await this.db.query(`update matieres set libellemat=? where codemat =?`,
            [lib, id]
        );
        await this.db.query(`update classematiere set nbcredit=? where codemat =? and codecl=?`,
            [credit, id, codecl]
        );
    }

    async addOne(lib, credit, codecl)
    {
        const [rows] = await this.db.query(`INSERT INTO matieres(libellemat) values (?)`,
            [lib]
        );
        await this.db.query(`INSERT INTO classematiere(codecl, codemat,nbcredit) values (?,?,?)`,
            [codecl, rows.insertId, credit]
        );
    }

}

module.exports = {MatiereModel};