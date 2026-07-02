import { weatherData } from '../../utils/fakeData';
import { MdLocationOn, MdAir, MdWaterDrop, MdVisibility } from 'react-icons/md';
import { WiStrongWind } from 'react-icons/wi';

const WeatherWidget = () => {
  return (
    <div className="glass-card p-3 weather-widget">
      <h6 className="text-primary-sx mb-3">
        <MdLocationOn className="me-1" /> {weatherData.location}
      </h6>
      <div className="weather-temp">{weatherData.temperature}°C</div>
      <p className="text-muted-sx mb-3">{weatherData.condition}</p>
      <div className="weather-details">
        <div className="weather-detail">
          <span><MdWaterDrop className="me-1" /> Humidity</span>
          <span>{weatherData.humidity}%</span>
        </div>
        <div className="weather-detail">
          <span><WiStrongWind className="me-1" /> Wind</span>
          <span>{weatherData.windSpeed} km/h</span>
        </div>
        <div className="weather-detail">
          <span><MdVisibility className="me-1" /> Visibility</span>
          <span>{weatherData.visibility} km</span>
        </div>
        <div className="weather-detail">
          <span><MdAir className="me-1" /> Pressure</span>
          <span>{weatherData.pressure} hPa</span>
        </div>
      </div>
    </div>
  );
};

export default WeatherWidget;
