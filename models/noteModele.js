class NoteModel {
  constructor(db) {
    this.db = db;
  }

  // ===============================
  // TOUTES LES NOTES (jointures)
  // ===============================
  async getAll() {
    const [rows] = await this.db.query(`
      SELECT 
        e.matriculeEt,
        e.matricule,
        e.nomEt,
        e.prenomEt,
        e.emailparent,

        i.numIns,
        i.codeCl,
        i.valid,

        c.libelleCl,

        m.codeMat,
        m.libelleMat,

        ev.codeper,
        ev.note,
        ev.dateEv,
        ev.lib,
        ev.ideval,

        p.libellePer
      FROM evaluer ev
      JOIN inscriptions i ON ev.numIns = i.numIns
      JOIN etudiants e ON i.matriculeEt = e.matriculeEt
      JOIN classes c ON i.codeCl = c.codeCl
      JOIN matieres m ON ev.codeMat = m.codeMat
      JOIN periodes p ON ev.codeper = p.codeper
      WHERE i.valid = 1
      ORDER BY c.libelleCl, m.libelleMat, e.nomEt
    `);

    return rows;
  }



async getEvalInfoForMail(ideval) {

  const [rows] = await this.db.query(
    `SELECT 
        e.emailparent,
        e.NomEt AS nomet,
        e.prenomEt AS prenomet,
        c.libelleCl,
        m.libelleMat,
        ev.lib AS libnote,
        ev.dateEv
     FROM evaluer ev
     JOIN inscriptions i ON ev.numIns = i.numIns
     JOIN etudiants e ON i.matriculeEt = e.matriculeEt
     JOIN classes c ON i.codeCl = c.codeCl
     JOIN matieres m ON ev.codeMat = m.codeMat
     WHERE ev.ideval = ?`,
    [ideval]
  );

  return rows[0]; // retourne l’objet avec les champs demandés
}


  // ===============================
  // AJOUT OU MODIFICATION NOTE
  // ===============================
  async addOrUpdate({ matriculeEns, codeMat, numIns, codeper, note, dateEv, libNote }) {
    const [result] = await this.db.query(
      `
      INSERT INTO evaluer (matriculeEns, codeMat, numIns, codeper, note, dateEv, lib)
      VALUES (?, ?, ?, ?, ?, ?,?)
      ON DUPLICATE KEY UPDATE
        note = VALUES(note),
        dateEv = NOW()
      `,
      [matriculeEns, codeMat, numIns, codeper, note,dateEv,libNote]
    );

    return result.insertId;
  }

  async Update(id, note, lib)
  {console.log([lib, note, id]);
    await this.db.query(
      `
      update evaluer set lib=?, note=? where ideval=?
      `,
      [lib, note, id]
    );


  }

  async getMailEtu(idper)
  {
        const [rows] = await this.db.query(`select e.*
            from etudiants as e 
            where e.matriculeEt = ?`,[idper]
        );
        return rows[0];
  }

  // ===============================
  // SUPPRESSION NOTE
  // ===============================
  async deleteOne(id) {
    await this.db.query(
      `
      DELETE FROM evaluer
      WHERE ideval= ?
      `,
      [id]
    );
  }
}

module.exports = { NoteModel };
