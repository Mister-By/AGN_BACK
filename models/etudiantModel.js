class EtudiantModel 
{
    constructor(db) 
    {
        this.db = db;    
    }
    async getAll()
    {
        const [rows] = await this.db.query(`select e.*, i.numins,i.codecl,i.acces,i.valid,i.dateins, c.* 
            from etudiants as e join inscriptions as i join classes as c on e.matriculeEt=i.matriculeEt and i.codecl=c.codecl
            ORDER BY i.matriculeEt desc`
        );
        return rows;
    }

    async getOne(idper)
    {
        const [rows] = await this.db.query(`select e.*, i.numins,i.codecl, i.acces,c.* 
            from etudiants as e join inscriptions as i join classes as c on e.matriculeEt=i.matriculeEt and i.codecl=c.codecl
            where e.matriculeEt = ?`,[idper]
        );
        return rows[0];
    }

    async deleteOne(idper)
    {
        await this.db.query("delete from inscriptions where numIns = ?",[idper]);
    }

    async setOne(id, n, p, e, ep, ph) {
        ph? 
  await this.db.query(
    `UPDATE etudiants 
     SET NomEt=?, prenomEt=?, email=?, emailparent=?, photoEt=?
     WHERE matriculeEt=?`,
    [n, p, e, ep, ph, id]
  ): await this.db.query(
    `UPDATE etudiants 
     SET NomEt=?, prenomEt=?, email=?, emailparent=?
     WHERE matriculeEt=?`,
    [n, p, e, ep, id]
  );
  

}

async setInsOne(id, n, p, e, ep, ph, codecl) {
        ph? 
  await this.db.query(
    `UPDATE etudiants 
     SET NomEt=?, prenomEt=?, email=?, emailparent=?, photoEt=?
     WHERE matriculeEt=?`,
    [n, p, e, ep, ph, id]
  ): await this.db.query(
    `UPDATE etudiants 
     SET NomEt=?, prenomEt=?, email=?, emailparent=?
     WHERE matriculeEt=?`,
    [n, p, e, ep, id]
  );

  if(codecl)
{
    console.log("wshhh"+id+"  "+codecl);
    
    await this.db.query(
      `INSERT INTO inscriptions(dateIns, codeCl, matriculeEt)
       VALUES (?, ?, ?)`,
      [new Date().toISOString().split("T")[0], codecl, id]
    );
}
}


    async addOne(n, p,mat, e, mdp, ep, ph, codecl, a)
    {
        const [rows] = await this.db.query(`INSERT INTO etudiants(nomet,prenomet,matricule,email,mdp, emailparent, photoet) values (?,?,?,?,?,?,?)`,
            [n, p,mat, e, mdp, ep, ph]
        );

        await this.db.query(`INSERT INTO inscriptions(dateins, codecl, matriculeet,acces) values (?,?,?,?)`,
            [`${new Date().toISOString().split('T')[0]}`, codecl, rows.insertId, a]
        );
        
        //return rows.insertId;
    }
    
async existMatricule(m) {
  const [rows] = await this.db.query(
    "SELECT matricule FROM etudiants WHERE matricule = ?",
    [m]
  );
  return rows.length > 0;
}

async inval(n) 
{
    await this.db.query(
      `UPDATE inscriptions set valid = 0 where numIns=?`,
      [n]
    );
}

}

module.exports = {EtudiantModel};