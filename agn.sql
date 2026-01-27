CREATE DATABASE bdevaluation;
USE bdevaluation;

CREATE TABLE admins(
   matriculeAd INT AUTO_INCREMENT,
   nom VARCHAR(50),
   prenom VARCHAR(50),
   email VARCHAR(250),
   mdp VARCHAR(250),
   PRIMARY KEY(matriculeAd)
);

CREATE TABLE personnels(
   matriculePers INT AUTO_INCREMENT,
   nom VARCHAR(50),
   prenom VARCHAR(50),
   email VARCHAR(250),
   mdp VARCHAR(250),
   PRIMARY KEY(matriculePers)
);

CREATE TABLE enseignants(
   matriculeEns INT AUTO_INCREMENT,
   nomEns VARCHAR(50),
   prenomEns VARCHAR(50),
   telEns VARCHAR(20),
   email VARCHAR(250),
   mdp VARCHAR(250),
   acces VARCHAR(50),
   PRIMARY KEY(matriculeEns)
);

CREATE TABLE etudiants(
   matriculeEt INT AUTO_INCREMENT,
   matricule varchar(20)
   NomEt VARCHAR(50),
   prenomEt VARCHAR(50),
   photoEt VARCHAR(50),
   email VARCHAR(50),
   emailparent VARCHAR(50),
   mdp VARCHAR(250),
   
   PRIMARY KEY(matriculeEt)
);

CREATE TABLE classes(
   codeCl INT AUTO_INCREMENT,
   libelleCl VARCHAR(50),
   PRIMARY KEY(codeCl)
);

CREATE TABLE Matieres(
   codeMat INT AUTO_INCREMENT,
   libelleMat VARCHAR(50),
   PRIMARY KEY(codeMat)
);

CREATE TABLE classematiere (
  codeCl INT,
  codeMat INT,
  nbcredit INT NOT NULL,
  PRIMARY KEY(codeCl, codeMat),
  FOREIGN KEY (codeCl) REFERENCES classes(codecl),
  FOREIGN KEY (codeMat) REFERENCES Matieres(codeMat)
);

CREATE TABLE inscriptions(
   numIns INT AUTO_INCREMENT,
   dateIns VARCHAR(20),
   codeCl INT NOT NULL,
   matriculeEt INT NOT NULL,
   valid BOOL default 1,
   acces varchar(20),
   PRIMARY KEY(numIns),
   FOREIGN KEY(codeCl) REFERENCES classes(codeCl),
   FOREIGN KEY(matriculeEt) REFERENCES etudiants(matriculeEt)
);

CREATE TABLE periodes(
   codeper INT AUTO_INCREMENT,
   libellePer VARCHAR(50),
   debutPer VARCHAR(50),
   finPer VARCHAR(50),
   PRIMARY KEY(codeper)
);

CREATE TABLE evaluer(
   ideval INT AUTO_INCREMENT,
   matriculeEns INT,
   codeMat INT,
   numIns INT,
   codeper INT,
   dateEv VARCHAR(50),
   note DECIMAL(15,2),
   lib VARCHAR(20),
   PRIMARY KEY(ideval,matriculeEns, codeMat, numIns, codeper),
   FOREIGN KEY(matriculeEns) REFERENCES enseignants(matriculeEns),
   FOREIGN KEY(codeMat) REFERENCES Matieres(codeMat),
   FOREIGN KEY(numIns) REFERENCES inscriptions(numIns),
   FOREIGN KEY(codeper) REFERENCES periodes(codeper)
);



INSERT INTO admins
  (nom, prenom, email, mdp)
VALUES (
  "Niamien", "Yvan", "niamienyvan@gmail.com", "$2b$10$pK7X2QkGChP1kEH6Ua5BreDLxX1dRvh30d/mFYsuF1vcTPAgHnoKq"
);