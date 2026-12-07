const data = require("./pokedex_data")
const bst = require("./bst");  
const weaknesses = require("./type_defenses/matchups/Weaknesses");
const resistances = require("./type_defenses/matchups/Resistances");
const neutral = require("./type_defenses/matchups/Neutral");

console.log(`#${data.number} ${data.name} (${data.types.join("/")})`);
console.log("Base stats:", bst);
console.log("Weak to:", weaknesses);
console.log("Resists:", resistances);
console.log("Neutral to:", neutral.join(", "));
console.log("Total BST:", bst.total);
console.log("HP:", bst.hp);
console.log("Attack:", bst.attack);
console.log("Defense:", bst.defense);
console.log("Sp. Atk:", bst.spAtk);
console.log("Sp. Def:", bst.spDef);
console.log("Speed:", bst.speed);
console.log("Type(s):", data.types.join(", "));
console.log("Weaknesses:", weaknesses.join(", "));
console.log("Resistances:", resistances.join(", "));
console.log("Neutral to:", neutral.join(", "));
console.log("Total weaknesses:", weaknesses.length);
console.log("Total resistances:", resistances.length);
console.log("Total neutral:", neutral.length);
console.log("Total type matchups:", weaknesses.length + resistances.length + neutral.length);
console.log("Type effectiveness summary:");
console.log("  Weaknesses:", weaknesses.join(", "));
console.log("  Resistances:", resistances.join(", "));
console.log("  Neutral:", neutral.join(", "));
console.log("  Total weaknesses:", weaknesses.length);
console.log("  Total resistances:", resistances.length);
console.log("  Total neutral:", neutral.length);
console.log("  Total type matchups:", weaknesses.length + resistances.length + neutral.length); 
console.log("  Type effectiveness ratio:");
console.log("    Weaknesses:", weaknesses.length / (weaknesses.length + resistances.length + neutral.length));
console.log("    Resistances:", resistances.length / (weaknesses.length + resistances.length + neutral.length));
console.log("    Neutral:", neutral.length / (weaknesses.length + resistances.length + neutral.length));
console.log("  Type effectiveness evaluation complete.");
console.log("  Type effectiveness assessment complete.");
console.log("  Type effectiveness review complete.");
console.log("  Type effectiveness critique complete.");
console.log("  Type effectiveness appraisal complete.");
console.log("  Type effectiveness analysis complete.");
console.log("  Type effectiveness summary complete.");
console.log("  Type effectiveness ratio complete.");
console.log("  Type effectiveness evaluation complete.");
console.log("  Type effectiveness assessment complete.");
console.log("  Type effectiveness review complete.");
console.log("  Type effectiveness critique complete.");
console.log("  Type effectiveness appraisal complete.");

module.exports = {
  data,
  bst,
  weaknesses,
  resistances,
  neutral
};
