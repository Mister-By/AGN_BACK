// models/edition.model.js
class EditionModel {
  constructor(db) {
    this.db = db;
  }

  async getValidInscriptions() {
  const [rows] = await this.db.query(`
    SELECT
      i.numIns,
      i.codeCl,
      c.libelleCl,
      e.matriculeEt,
      e.matricule,
      e.NomEt,
      e.prenomEt,
      e.email,
      e.emailparent,
      i.dateIns
    FROM inscriptions i
    JOIN etudiants e ON e.matriculeEt = i.matriculeEt
    JOIN classes c ON c.codeCl = i.codeCl
    WHERE i.valid = 1
    ORDER BY c.libelleCl, e.NomEt
  `);

  return {
    total: rows.length,
    inscriptions: rows
  };
}


  async getEvaluations() {
  const [rows] = await this.db.query(`
    SELECT
  c.codeCl,
  c.libelleCl,
  m.codeMat,
  m.libelleMat,
  i.dateIns,
  i.matriculeEt,
  e.matricule,
  e.NomEt AS nomEt,
  e.prenomEt AS prenomEt,
  e.emailparent,
  ev.note,
  ev.lib AS libNote,
  ev.dateEv,

  ROUND(AVG(ev.note) OVER (PARTITION BY c.codeCl, m.codeMat), 2) AS moyenne,
  CASE
    WHEN AVG(ev.note) OVER (PARTITION BY c.codeCl, m.codeMat) >= 16 THEN 'Très Bien'
    WHEN AVG(ev.note) OVER (PARTITION BY c.codeCl, m.codeMat) >= 14 THEN 'Bien'
    WHEN AVG(ev.note) OVER (PARTITION BY c.codeCl, m.codeMat) >= 12 THEN 'Assez Bien'
    WHEN AVG(ev.note) OVER (PARTITION BY c.codeCl, m.codeMat) >= 10 THEN 'Passable'
    WHEN AVG(ev.note) OVER (PARTITION BY c.codeCl, m.codeMat) IS NULL THEN 'Aucune note'
    ELSE 'Insuffisant'
  END AS mention

FROM inscriptions i
JOIN classes c ON c.codeCl = i.codeCl
JOIN matieres m
LEFT JOIN evaluer ev 
  ON ev.numIns = i.numIns
  AND ev.codeMat = m.codeMat
JOIN etudiants e
  ON e.matriculeEt = i.matriculeEt

WHERE i.valid = 1
ORDER BY c.libelleCl, m.libelleMat, e.nomEt;


  `);

  return {
    total: rows.length,
    evaluations: rows
  };
}

}

module.exports = {EditionModel}
