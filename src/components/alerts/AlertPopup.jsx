import { AnimatePresence, motion } from 'framer-motion';
import { MdWarning, MdClose, MdVideocam } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';
import useAlerts from '../../hooks/useAlerts';
import { formatDateTime } from '../../utils/helpers';
import { ROUTES } from '../../utils/constants';
import Button from '../common/Button';

const AlertPopup = () => {
  const { activePopup, dismissPopup, dismissAlert } = useAlerts();
  const navigate = useNavigate();

  if (!activePopup) return null;

  const handleViewLive = () => {
    dismissPopup();
    navigate(ROUTES.AI_THREAT);
  };

  const handleDismiss = () => {
    dismissAlert(activePopup.id);
  };

  return (
    <AnimatePresence>
      <motion.div
        className="alert-popup-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="alert-popup"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ type: 'spring', damping: 20 }}
        >
          <div className="alert-popup-header">
            <MdWarning size={24} />
            <h4>THREAT DETECTED — {activePopup.type.toUpperCase()}</h4>
          </div>
          <div className="alert-popup-body">
            <div className="alert-detail-row">
              <span className="alert-detail-label">Threat</span>
              <span className="alert-detail-value text-danger">{activePopup.type}</span>
            </div>
            <div className="alert-detail-row">
              <span className="alert-detail-label">Camera</span>
              <span className="alert-detail-value">{activePopup.camera}</span>
            </div>
            <div className="alert-detail-row">
              <span className="alert-detail-label">Location</span>
              <span className="alert-detail-value">{activePopup.location}</span>
            </div>
            <div className="alert-detail-row">
              <span className="alert-detail-label">Time</span>
              <span className="alert-detail-value">{formatDateTime(new Date(activePopup.time))}</span>
            </div>
            <div className="alert-detail-row">
              <span className="alert-detail-label">Confidence</span>
              <span className="alert-detail-value alert-confidence">
                {Number(activePopup.confidence).toFixed(1)}%
              </span>
            </div>
          </div>
          <div className="alert-popup-actions">
            <Button variant="outline-secondary" onClick={handleDismiss} icon={MdClose}>
              Dismiss
            </Button>
            <Button variant="danger" onClick={handleViewLive} icon={MdVideocam}>
              View Live
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default AlertPopup;
