import Chart from 'react-apexcharts';
import { missions } from '../../utils/fakeData';

const MissionChart = () => {
  const options = {
    chart: { type: 'donut', background: 'transparent' },
    colors: ['#00ff88', '#00d4ff', '#ff6b35', '#ffc107', '#ff3366'],
    labels: missions.map((m) => m.name.split(' ').slice(-1)[0]),
    legend: { position: 'bottom', labels: { colors: '#7a9bb5' } },
    plotOptions: {
      pie: {
        donut: {
          size: '65%',
          labels: {
            show: true,
            total: { show: true, label: 'Progress', color: '#7a9bb5' },
          },
        },
      },
    },
    tooltip: { theme: 'dark' },
  };

  const series = missions.map((m) => m.progress);

  return <Chart options={options} series={series} type="donut" height={300} />;
};

export default MissionChart;
