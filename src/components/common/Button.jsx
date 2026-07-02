import { Button as BSButton } from 'react-bootstrap';

const Button = ({
  children,
  variant = 'primary',
  size,
  className = '',
  icon: Icon,
  loading = false,
  ...props
}) => {
  return (
    <BSButton
      variant={variant}
      size={size}
      className={`sx-btn ${className}`}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading ? (
        <span className="spinner-border spinner-border-sm me-2" role="status" />
      ) : Icon ? (
        <Icon className="me-2" />
      ) : null}
      {children}
    </BSButton>
  );
};

export default Button;
