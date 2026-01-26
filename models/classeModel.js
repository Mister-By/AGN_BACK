class ClasseModel 
{
    constructor(db) 
    {
        this.db = db;    
    }
    async getAll()
    {
        const [rows] = await this.db.query("select * from classes");
        return rows;
    }

    async getOne(idper)
    {
        const [rows] = await this.db.query("select * from classes where codecl = ?",[idper]);
        return rows[0];
    }

    async deleteOne(idper)
    {
        await this.db.query("delete from classes where codecl = ?",[idper]);
    }

    async setOne(id, lib)
    {
        await this.db.query(`update classes set libellecl=? where codecl =?`,
            [lib, id]
        );
    }

    async addOne(lib)
    {
        const [rows] = await this.db.query(`INSERT INTO classes(libellecl) values (?)`,
            [lib]
        );
        //return rows.insertId;
    }

}

module.exports = {ClasseModel};