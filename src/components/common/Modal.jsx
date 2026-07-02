import { Modal as BSModal } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';

const Modal = ({ show, onHide, title, children, size = 'lg', footer, className = '' }) => {
  return (
    <AnimatePresence>
      {show && (
        <BSModal show={show} onHide={onHide} size={size} centered className={`sx-modal ${className}`}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            {title && (
              <BSModal.Header closeButton closeVariant="white" className="border-secondary">
                <BSModal.Title>{title}</BSModal.Title>
              </BSModal.Header>
            )}
            <BSModal.Body>{children}</BSModal.Body>
            {footer && <BSModal.Footer className="border-secondary">{footer}</BSModal.Footer>}
          </motion.div>
        </BSModal>
      )}
    </AnimatePresence>
  );
};

export default Modal;
