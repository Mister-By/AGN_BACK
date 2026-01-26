

const bcrypt = require("bcryptjs");

// (async ()=>{
// const m = await bcrypt.hash("yvan", 10);
// console.log(m);})();

function genererMdp() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+[]{}<>?";
  return Array.from({length: 8}, () => chars[Math.floor(Math.random() * chars.length)]).join('');
}

module.exports = {genererMdp};

