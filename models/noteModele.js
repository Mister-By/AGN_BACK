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

        i.numIns,
        i.codeCl,
        i.valid,

        c.libelleCl,

        m.codeMat,
        m.libelleMat,

        ev.codeper,
        ev.note,
        ev.dateEv,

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

  // ===============================
  // AJOUT OU MODIFICATION NOTE
  // ===============================
  async addOrUpdate({ matriculeEns, codeMat, numIns, codeper, note, libNote }) {
    const [result] = await this.db.query(
      `
      INSERT INTO evaluer (matriculeEns, codeMat, numIns, codeper, note, dateEv, lib)
      VALUES (?, ?, ?, ?, ?, NOW(),?)
      ON DUPLICATE KEY UPDATE
        note = VALUES(note),
        dateEv = NOW()
      `,
      [matriculeEns, codeMat, numIns, codeper, note,libNote]
    );

    return result;
  }

  // ===============================
  // SUPPRESSION NOTE
  // ===============================
  async deleteOne({ matriculeEns, codeMat, numIns, codeper }) {
    const [result] = await this.db.query(
      `
      DELETE FROM evaluer
      WHERE matriculeEns = ?
        AND codeMat = ?
        AND numIns = ?
        AND codeper = ?
      `,
      [matriculeEns, codeMat, numIns, codeper]
    );

    return result;
  }
}

module.exports = { NoteModel };
