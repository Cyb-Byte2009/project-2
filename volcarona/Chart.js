import Chart from 'chart.js/auto';

const volcaronaChartOptions = {
  plugins: {
    title: {
      display: true,
      text: 'Volcarona'
    }
  }
};

function registerChartComponents() {
  // chart.js/auto registers the built-in controllers, scales, and plugins.
  return Chart;
}

export default Chart;
export { Chart, registerChartComponents, volcaronaChartOptions };
