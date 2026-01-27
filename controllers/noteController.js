const { transporter } = require("../configs/mail");

class NoteController {
  constructor(noteModel) {
    this.noteModel = noteModel;
  }

  // ===============================
  // GET ALL
  // ===============================
  async getAll(req, res) {
    try {
      const data = await this.noteModel.getAll();
      res.status(200).json(data);
      console.log(data);
      
      return;
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Erreur récupération notes" });
    }
  }

  

  // ===============================
  // ADD OR UPDATE
  // ===============================
  async addOrUpdate(req, res) {
    try {
      const { codeMat, numIns, codeper, note, libNote } = req.body;

      if (!codeMat || !numIns || !codeper || note === undefined || !libNote) {
        return res.status(400).json({ message: "Champs manquants" });
      }

      // professeur connecté
      const matriculeEns = req.userId;
      const dateEv = new Date().toISOString().split("T")[0];

      const idEval = await this.noteModel.addOrUpdate({
        matriculeEns,
        codeMat,
        numIns,
        codeper,
        note,
        dateEv,
        libNote,
      });

      // renvoyer la structure complète (comme frontend attend)
      const data = await this.noteModel.getAll();

      //envoie de mail si pas la moyenne
      //1) info de etudiants et evaluation
      if(idEval && note < 10)
      {
        const info = await this.noteModel.getEvalInfoForMail(idEval);
        
        transporter.sendMail({
          from: process.env.MAIL_NAME,
          to: info.emailparent,
          subject: "Suivi étudiant",
          html: `
            <div style="font-family: Arial, sans-serif; color:#333; line-height:1.5;">
              <h2 style="color:#2c3e50;">Suivi de la moyenne</h2>
              <p>Bonjour,</p>
              <p>
                Nous vous informons que votre enfant <strong>${info.prenomet} ${info.nomet}</strong>, 
                inscrit en classe de <strong>${info.libelleCl}</strong>, a obtenu la note suivante :
              </p>
              <ul>
                <li><strong>Matière :</strong> ${info.libelleMat}</li>
                <li><strong>classe :</strong> ${info.libelleCl}</li>
                <li><strong>Évaluation :</strong> ${info.libnote}</li>
                <li><strong>Date :</strong> ${info.dateEv}</li>
                <li><strong>Note :</strong> ${note}</li>
              </ul>
              <p>
                Merci de suivre régulièrement ses résultats afin de l’accompagner dans sa progression.
              </p>
              <p style="margin-top:20px;">Cordialement,<br>Yvan Niamien</p>
            </div>
          `
        });

      }
      

      res.status(200).json(data);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Erreur enregistrement note" });
    }
  }

  async Update(req, res) {
    try {
      const {ideval, note, libNote } = req.body;
      
      if (!note === undefined || !libNote || !ideval) {
        return res.status(400).json({ message: "Champs manquants" });
      }

      
console.log("---------ahi--------");

      await this.noteModel.Update(
        ideval,
        note,
        libNote,
      );

      // renvoyer la structure complète (comme frontend attend)
      const data = await this.noteModel.getAll();

      //envoie de mail si pas la moyenne
      //1) info de etudiants et evaluation
      if(ideval && note < 10)
      {
        const info = await this.noteModel.getEvalInfoForMail(idEval);
        
        transporter.sendMail({
          from: process.env.MAIL_NAME,
          to: info.emailparent,
          subject: "Suivi étudiant",
          html: `
            <div style="font-family: Arial, sans-serif; color:#333; line-height:1.5;">
              <h2 style="color:#2c3e50;">Suivi de la moyenne</h2>
              <p>Bonjour,</p>
              <p>
                Nous vous informons que votre enfant <strong>${info.prenomet} ${info.nomet}</strong>, 
                inscrit en classe de <strong>${info.libelleCl}</strong>, a obtenu la note suivante :
              </p>
              <ul>
                <li><strong>Matière :</strong> ${info.libelleMat}</li>
                <li><strong>classe :</strong> ${info.libelleCl}</li>
                <li><strong>Évaluation :</strong> ${info.libnote}</li>
                <li><strong>Date :</strong> ${info.dateEv}</li>
                <li><strong>Note :</strong> ${note}</li>
              </ul>
              <p>
                Merci de suivre régulièrement ses résultats afin de l’accompagner dans sa progression.
              </p>
              <p style="margin-top:20px;">Cordialement,<br>Yvan Niamien</p>
            </div>
          `
        });

      }
      

      res.status(200).json(data);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Erreur enregistrement note" });
    }
  }

  // ===============================
  // DELETE
  // ===============================
  async deleteOne(req, res) {
    try {
      const { idEval } = req.body;

      await this.noteModel.deleteOne(idEval);

      const data = await this.noteModel.getAll();
      res.status(200).json(data);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Erreur suppression note" });
    }
  }
}

module.exports = { NoteController };
