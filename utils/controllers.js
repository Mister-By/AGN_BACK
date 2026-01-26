const { db } = require("../configs/db");
const { AdminController } = require("../controllers/adminController");
const { ProfController } = require("../controllers/profController");
const { AdminModel } = require("../models/adminModel");
const { ProfModel } = require("../models/profModel");

const adminModel = new AdminModel(db);
const profModel = new ProfModel(db);
const controllers = {
    "admins": new AdminController(adminModel),
    "enseignants": new ProfController(profModel),

};

module.exports = {controllers};