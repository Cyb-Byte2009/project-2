import Chart, { Bar } from 'chart.js'; 
import bst from './volcarona/bst.js';

const ctx = document.getElementById('myChart').getContext('2d');
const myChart = new Chart(ctx, {
    type: 'bar',
    data: {
        labels: ['HP', 'Attack', 'Defense', 'Special Attack', 'Special Defense', 'Speed'],
        datasets: [{
            label: 'Volcarona BST',
            data: [bst.hp, bst.attack, bst.defense, bst.special_attack, bst.special_defense, bst.speed],
            backgroundColor: 'rgba(230, 138, 33, 0.94)',
            borderColor: 'rgb(199, 58, 58)',
            borderWidth: 1
        }]
    },
    options: {
        responsive: true,
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
});