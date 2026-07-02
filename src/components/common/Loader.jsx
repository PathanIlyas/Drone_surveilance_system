import { Spinner } from 'react-bootstrap';

const Loader = ({ message = 'Loading...', fullScreen = false }) => {
  if (fullScreen) {
    return (
      <div className="d-flex flex-column align-items-center justify-content-center" style={{ minHeight: '60vh' }}>
        <Spinner animation="border" variant="success" style={{ width: '3rem', height: '3rem' }} />
        <p className="text-muted-sx mt-3 loading-dots">{message}</p>
      </div>
    );
  }

  return (
    <div className="text-center py-4">
      <Spinner animation="border" size="sm" variant="success" />
      <span className="text-muted-sx ms-2">{message}</span>
    </div>
  );
};

export default Loader;
