export const Input = ({ label, className = '', ...props }) => (
  <div className={className}>
    {label && <label>{label}</label>}
    <input {...props} />
  </div>
);
