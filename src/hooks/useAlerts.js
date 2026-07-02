import { useAlertContext } from '../context/AlertContext';

export const useAlerts = () => {
  const context = useAlertContext();
  return context;
};

export default useAlerts;
