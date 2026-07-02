import Chart from 'react-apexcharts';
import { drones } from '../../utils/fakeData';
import { getBatteryColor } from '../../utils/helpers';

const BatteryChart = ({ droneId }) => {
  const drone = drones.find((d) => d.id === droneId) || drones[0];
  const color = getBatteryColor(drone.battery);

  const options = {
    chart: { type: 'radialBar', background: 'transparent' },
    colors: [color],
    plotOptions: {
      radialBar: {
        hollow: { size: '60%' },
        dataLabels: {
          name: { color: '#7a9bb5', fontSize: '14px' },
          value: { color: color, fontSize: '24px', fontWeight: 700, formatter: (val) => `${val}%` },
        },
      },
    },
    labels: ['Battery'],
  };

  const series = [drone.battery];

  return <Chart options={options} series={series} type="radialBar" height={250} />;
};

export default BatteryChart;
