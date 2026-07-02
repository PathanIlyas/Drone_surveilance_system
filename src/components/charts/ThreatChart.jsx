import Chart from 'react-apexcharts';
import { chartData } from '../../utils/fakeData';

const ThreatChart = () => {
  const options = {
    chart: {
      type: 'area',
      toolbar: { show: false },
      background: 'transparent',
      sparkline: { enabled: false },
    },
    colors: ['#ff3366'],
    fill: {
      type: 'gradient',
      gradient: { shadeIntensity: 1, opacityFrom: 0.4, opacityTo: 0.05 },
    },
    stroke: { curve: 'smooth', width: 2 },
    xaxis: {
      categories: ['00', '02', '04', '06', '08', '10', '12', '14', '16', '18', '20', '22'],
      labels: { style: { colors: '#7a9bb5' } },
    },
    yaxis: { labels: { style: { colors: '#7a9bb5' } } },
    grid: { borderColor: 'rgba(0,255,136,0.08)' },
    tooltip: { theme: 'dark' },
  };

  const series = [{ name: 'Threats', data: chartData.threatsByHour }];

  return <Chart options={options} series={series} type="area" height={280} />;
};

export default ThreatChart;
