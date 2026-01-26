class PeriodeModel 
{
    constructor(db) 
    {
        this.db = db;    
    }
    async getAll()
    {
        const [rows] = await this.db.query("select * from periodes");
        return rows;
    }

    async getOne(idper)
    {
        const [rows] = await this.db.query("select * from periodes where codeper = ?",[idper]);
        return rows[0];
    }

    async deleteOne(idper)
    {
        await this.db.query("delete from periodes where codeper = ?",[idper]);
    }

    async setOne(id, lib, debut, fin)
    {
        await this.db.query(`update periodes set libelleper=?, debutper=?, finper=? where codeper =?`,
            [lib, debut, fin,id]
        );
    }

    async addOne(lib, debut, fin)
    {
        const [rows] = await this.db.query(`INSERT INTO periodes(libelleper, debutper, finper) values (?,?,?)`,
            [lib, debut, fin]
        );
        //return rows.insertId;
    }

}

module.exports = {PeriodeModel};