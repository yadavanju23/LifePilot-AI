import './Button.css';

export default function Button({ children, variant = 'primary', className = '', ...props }) {
  return (
    <button className={`app-btn app-btn-${variant} ${className}`.trim()} {...props}>
      {children}
    </button>
  );
}
