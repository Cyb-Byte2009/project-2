const stats = {
    hp: 85,
    attack: 60,
    defense:65,
    spAtk: 135,
    spDef: 105,
    speed: 100
};

const bst = Object.values(stats).reduce((sum, val) => sum + val, 0);

console.log('Volcarona Base Stat Total:${bst}');