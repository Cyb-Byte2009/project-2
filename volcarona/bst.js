const bst = {
    hp: 85,
    attack: 60,
    defense: 65,
    special_attack: 135,
    special_defense: 105,
    speed: 100
};


bst.total= Object.values(bst).reduce((sum, val) => sum + val, 0); // 550

module.exports = bst;