import Chart from 'react-apexcharts';
import { chartData } from '../../utils/fakeData';

const AnalyticsChart = () => {
  const options = {
    chart: { type: 'bar', toolbar: { show: false }, background: 'transparent' },
    colors: ['#00ff88', '#00d4ff', '#ff6b35', '#ff3366', '#ffc107', '#7a9bb5'],
    plotOptions: { bar: { borderRadius: 4, columnWidth: '55%' } },
    xaxis: {
      categories: chartData.analyticsCategories,
      labels: { style: { colors: '#7a9bb5' } },
    },
    yaxis: { labels: { style: { colors: '#7a9bb5' } } },
    grid: { borderColor: 'rgba(0,255,136,0.08)' },
    tooltip: { theme: 'dark' },
  };

  const series = [{ name: 'Detections', data: chartData.analyticsValues }];

  return <Chart options={options} series={series} type="bar" height={280} />;
};

export default AnalyticsChart;
