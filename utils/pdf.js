const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

// Fonction utilitaire pour générer un nom de fichier aléatoire
function nomAleatoire() {
  return 'id_' + Math.random().toString(36).substring(2, 10) + '.pdf';
}

// Fonction principale
async function genererPdfIdentification( nom, prenom, email, tel, mdp, fonction = "Enseignant" ) {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  // HTML stylisé
  const html = `
    <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; padding: 40px; }
          h1 { color: #2c3e50; text-align: center; }
          .card {
            border: 2px solid #2c3e50;
            border-radius: 10px;
            padding: 20px;
            margin-top: 20px;
            background: #ecf0f1;
          }
          .info { margin: 10px 0; font-size: 16px; }
          .label { font-weight: bold; color: #34495e; }
        </style>
      </head>
      <body>
        <h1>Identifiants ${fonction}</h1>
        <div class="card">
          <div class="info"><span class="label">Nom :</span> ${nom}</div>
          <div class="info"><span class="label">Prénom :</span> ${prenom}</div>
          <div class="info"><span class="label">Email :</span> ${email}</div>
          ${tel !== null ? `<div class='info'><span class='label'>Téléphone :</span>'+ ${tel}+'</div>`: ""}
          <div class="info"><span class="label">Mot de passe :</span> ${mdp}</div>
        </div>
        <p style="margin-top:30px; text-align:center;">
          Vous pouvez utiliser ces identifiants pour vous connecter à la plateforme.
        </p>
      </body>
    </html>
  `;

  await page.setContent(html);

  // Générer un nom aléatoire
  const fileName = nomAleatoire();

  // Dossier cible
  let dir = "";
  if(fonction == "Enseignant")
  {
    dir = path.join(__dirname, '../public', 'identifiants', 'profs');
  }
  else if(fonction == "Etudiant")
  {
    dir = path.join(__dirname, '../public', 'identifiants', 'etudiants');
  }
  else
  {
    dir = path.join(__dirname, '../public', 'identifiants', 'personnels');
  }
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  // Générer le PDF
  await page.pdf({ path: path.join(dir, fileName), format: 'A4' });

  await browser.close();
  console.log(`PDF généré : ${fileName}`);
  return fileName;
}

// Exemple d’utilisation
// (async () => {
//   await genererPdfIdentification("Dupont","Jean","jean.dupont@example.com","+22501020304","Azerty@123");
// })();

module.exports = {genererPdfIdentification};