export const Dropdown = ({ label, children, className = '', ...props }) => (
  <div className={className}>
    {label && <label>{label}</label>}
    <select {...props}>{children}</select>
  </div>
);
