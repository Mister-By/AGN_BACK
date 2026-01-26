function isMail(mail) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail);
}

function isTel(tel) {
  // Regex : commence éventuellement par +, puis 8 à 15 chiffres
  const regex = /^\+?[0-9]{8,15}$/;
  return regex.test(tel);
}

// Exemples
// console.log(isTel("+2250102030445")); // true (format international)
// console.log(isTel("01234567"));     // true (8 chiffres)
// console.log(isTel("123"));          // false (trop court)
// console.log(isTel("01-23-45"));     // false (car tirets non autorisés)


function sanitizeEmail(value) {
    if (typeof value !== "string") return null;

    return value
        .trim()
        .toLowerCase()
        .replace(/\s+/g, "");
}
function isDate(d) 
{
    if(/^(\d{4})-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(d))
        return true;
    else
        return false;    
}
function escape(str) { return str .replace(/&/g, "&amp;") .replace(/</g, "&lt;") .replace(/>/g, "&gt;") .replace(/"/g, "&quot;") .replace(/'/g, "&#039;"); }

module.exports = {isMail, sanitizeEmail, isDate, escape, isTel};