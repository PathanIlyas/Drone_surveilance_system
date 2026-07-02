import Chart from 'react-apexcharts';
import { chartData } from '../../utils/fakeData';

const DroneChart = () => {
  const options = {
    chart: { type: 'bar', toolbar: { show: false }, background: 'transparent' },
    colors: ['#00ff88'],
    plotOptions: { bar: { borderRadius: 4, horizontal: true } },
    xaxis: {
      categories: ['DRN-001', 'DRN-002', 'DRN-003', 'DRN-004', 'DRN-005', 'DRN-006'],
      labels: { style: { colors: '#7a9bb5' } },
    },
    yaxis: { labels: { style: { colors: '#7a9bb5' } } },
    grid: { borderColor: 'rgba(0,255,136,0.08)' },
    tooltip: { theme: 'dark' },
  };

  const series = [{ name: 'Battery %', data: chartData.droneBattery }];

  return <Chart options={options} series={series} type="bar" height={280} />;
};

export default DroneChart;
