const express = require('express');
const {db} = require('../configs/db');
const { UserController } = require('../controllers/userController');
const { dashboardRouter } = require('../middlewares/dashboardRouter');
const auth = require('../middlewares/auth');
const { handleRole } = require('../middlewares/roleRouter');
const { PeriodeModel } = require('../models/periodeModel');
const { PeriodeController } = require('../controllers/periodeController');
const { ClasseModel } = require('../models/classeModel');
const { ClasseController } = require('../controllers/classController');
const { ProfModel } = require('../models/profModel');
const { ProfController } = require('../controllers/profController');
const { MatiereModel } = require('../models/matiereModel');
const { MatiereController } = require('../controllers/matiereController');
const { EtudiantModel } = require('../models/etudiantModel');
const { EtudiantController } = require('../controllers/etudiantController');
const { uploadPhotoEt } = require('../configs/storage');
const { UserModel } = require('../models/userModel');
const { NoteModel } = require('../models/noteModele');
const { NoteController } = require('../controllers/noteController');
const {EditionController} = require('../controllers/editionController');
const { EditionModel } = require('../models/etidionModel');

const router = express.Router();

//instanciation
const userModel = new UserModel(db);
const userController = new UserController(userModel);

const periodeModel = new PeriodeModel(db);
const periodeController = new PeriodeController(periodeModel);

const classeModel = new ClasseModel(db);
const classeController = new ClasseController(classeModel);

const profModel = new ProfModel(db);
const profController = new ProfController(profModel);

const matiereModel = new MatiereModel(db);
const matiereController = new MatiereController(matiereModel);

const etudiantModel = new EtudiantModel(db);
const etudiantController = new EtudiantController(etudiantModel);

const noteModel = new NoteModel(db);
const noteController = new NoteController(noteModel);

const editionModel = new EditionModel(db);
const editionController = new EditionController(editionModel);


router.get('/checkconnect', userController.checkConnect.bind(userController))
router.post("/login", userController.connectUser.bind(userController));

router.get("/dashboard", auth, dashboardRouter);

//===================== PERIODES ============================================

//avoir toutes les periodes
router.get("/parametrage/periode", auth, handleRole(["admins","personnels","enseignants"]), periodeController.getAllPeriode.bind(periodeController));
// ajouter une periode
router.post("/parametrage/periode/add", auth, handleRole(["admins","personnels"]), periodeController.addOnePeriode.bind(periodeController));
//avoir une periode
router.get("/parametrage/periode/:codeper", auth, handleRole(["admins","personnels"]), periodeController.getOnePeriode.bind(periodeController));
//modifier une periode
router.post("/parametrage/periode/:codeper", auth, handleRole(["admins","personnels"]), periodeController.setOnePeriode.bind(periodeController));
//supprimer une periode
router.post("/parametrage/periode/del/:codeper", auth, handleRole(["admins","personnels"]), periodeController.delOnePeriode.bind(periodeController));

//=================================================================================================
//===================== classe ====================================================================
//avoir toutes les classes
router.get("/parametrage/classe", auth, handleRole(["admins","personnels", "enseignants"]), classeController.getAllclasse.bind(classeController));
// ajouter une classe
router.post("/parametrage/classe/add", auth, handleRole(["admins","personnels"]), classeController.addOneclasse.bind(classeController));
//avoir une classe
router.get("/parametrage/classe/:codecl", auth, handleRole(["admins","personnels"]), classeController.getOneclasse.bind(classeController));
//modifier une classe
router.post("/parametrage/classe/:codecl", auth, handleRole(["admins","personnels"]), classeController.setOneclasse.bind(classeController));
//supprimer une classe
router.post("/parametrage/classe/del/:codecl", auth, handleRole(["admins","personnels"]), classeController.delOneclasse.bind(classeController));

//===================== PROFFESEUR ====================================================================
router.get("/parametrage/prof", auth, handleRole(["admins","personnels","enseignants"]), profController.getAllprof.bind(profController));
// ajouter une prof
router.post("/parametrage/prof/add", auth, handleRole(["admins","personnels"]), profController.addOneprof.bind(profController));
//avoir une prof
router.get("/parametrage/prof/:codeens", auth, handleRole(["admins","personnels","enseignants"]), profController.getOneprof.bind(profController));
//modifier une prof
router.post("/parametrage/prof/:codeens", auth, handleRole(["admins","personnels"]), profController.setOneprof.bind(profController));
//supprimer une prof
router.post("/parametrage/prof/del/:codeens", auth, handleRole(["admins","personnels"]), profController.delOneprof.bind(profController));
//avoir le fichier
router.get("/parametrage/prof/acces/:codeens", auth, handleRole(["admins","personnels"]), profController.getAccesprof.bind(profController));

//====================Matiere par classe=======================================
router.get("/parametrage/matiere", auth, handleRole(["admins","personnels","enseignants"]), matiereController.getAllmatiere.bind(matiereController));
// ajouter une matiere
router.post("/parametrage/matiere/add/:codecl", auth, handleRole(["admins","personnels"]), matiereController.addOnematiere.bind(matiereController));
//avoir une matiere
router.get("/parametrage/matiere/:codemat", auth, handleRole(["admins","personnels"]), matiereController.getOnematiere.bind(matiereController));
//modifier une matiere
router.post("/parametrage/matiere/:codecl/:codemat", auth, handleRole(["admins","personnels"]), matiereController.setOnematiere.bind(matiereController));
//supprimer une matiere
router.post("/parametrage/matiere/del/:codecl/:codemat", auth, handleRole(["admins","personnels"]), matiereController.delOnematiere.bind(matiereController));

//====================Etudiants=======================================
// avoir la liste
router.get("/saisie/inscription", auth, handleRole(["admins","personnels","enseignants"]), etudiantController.getAlletudiant.bind(etudiantController));
// ajouter une etudiant
router.post("/saisie/inscription/add/:codecl", auth, handleRole(["admins","personnels"]),uploadPhotoEt.single("photoEt"), etudiantController.addoneetudiant.bind(etudiantController));
//avoir une etudiant
router.get("/saisie/inscription/:matriculet", auth, handleRole(["admins","personnels"]), etudiantController.getOneetudiant.bind(etudiantController));
//modifier un etudiant
router.post("/saisie/inscription/:matriculet", auth, handleRole(["admins","personnels"]), uploadPhotoEt.single("photoEt"),etudiantController.setoneetudiant.bind(etudiantController));
//reinscrire un etudiant
router.post("/saisie/reinscription/:matriculet", auth, handleRole(["admins","personnels"]), uploadPhotoEt.single("photoEt"),etudiantController.setInsoneetudiant.bind(etudiantController));
//inval
router.post("/saisie/invalider/:numins", auth, handleRole(["admins","personnels"]), uploadPhotoEt.single("photoEt"),etudiantController.invalider.bind(etudiantController));
//supprimer une inscription
router.post("/saisie/inscription/del/:numins", auth, handleRole(["admins","personnels"]), etudiantController.delInsoneetudiant.bind(etudiantController));
//avoir le fichier
router.get("/saisie/inscription/acces/:acces", auth, handleRole(["admins","personnels"]), etudiantController.getAccesEtu.bind(etudiantController));


//========================= NOTE ===============================================

// récupérer toutes les notes (jointures complètes)
router.get(
  "/saisie/note",
  auth,
  handleRole(["admins", "enseignants"]),
  noteController.getAll.bind(noteController)
);

// ajouter ou modifier une note
router.post(
  "/saisie/note",
  auth,
  handleRole(["admins", "enseignants"]),
  noteController.addOrUpdate.bind(noteController)
);

router.post(
  "/saisie/note/m",
  auth,
  handleRole(["admins", "enseignants"]),
  noteController.Update.bind(noteController)
);

// supprimer une note
router.post(
  "/saisie/note/del",
  auth,
  handleRole(["admins", "enseignants"]),
  noteController.deleteOne.bind(noteController)
);

//-----------------editions------------------------------------

// routes/edition.route.js
router.get(
  "/editions/u",
  auth,
  handleRole(["admins", "enseignants"]),
  editionController.getInscriptions.bind(editionController)
);


router.get(
  "/editions/d",
  auth,
  handleRole(["admins", "enseignants"]),
  editionController.getEvaluations.bind(editionController)
);

router.post("/export-notes", auth,
  handleRole(["admins", "enseignants"]),
   editionController.exportNotes.bind(editionController)
);


router.post("/print/inscriptions", auth,
  handleRole(["admins", "enseignants"]),
   editionController.printInscriptions.bind(editionController)
);

module.exports  = router;