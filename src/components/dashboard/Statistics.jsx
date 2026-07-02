import ThreatChart from '../charts/ThreatChart';
import AnalyticsChart from '../charts/AnalyticsChart';

const Statistics = () => {
  return (
    <div className="row g-3">
      <div className="col-lg-6">
        <div className="glass-card p-3 h-100">
          <h6 className="text-primary-sx mb-3">Threat Activity (24H)</h6>
          <ThreatChart />
        </div>
      </div>
      <div className="col-lg-6">
        <div className="glass-card p-3 h-100">
          <h6 className="text-primary-sx mb-3">AI Detection Analytics</h6>
          <AnalyticsChart />
        </div>
      </div>
    </div>
  );
};

export default Statistics;
