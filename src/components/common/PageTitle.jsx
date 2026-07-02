import { motion } from 'framer-motion';

const PageTitle = ({ title, subtitle, actions, live = false }) => {
  return (
    <motion.div
      className="page-title d-flex align-items-start justify-content-between flex-wrap gap-3 mb-4"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div>
        <div className="d-flex align-items-center gap-3">
          <h2 className="mb-0">{title}</h2>
          {live && <span className="live-indicator">Live</span>}
        </div>
        {subtitle && <p className="text-muted-sx mb-0 mt-1">{subtitle}</p>}
      </div>
      {actions && <div className="page-header-actions d-flex gap-2 flex-wrap">{actions}</div>}
    </motion.div>
  );
};

export default PageTitle;
