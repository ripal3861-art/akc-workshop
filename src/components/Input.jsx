const Input = ({ 
  type = 'text', 
  value, 
  onChange, 
  placeholder = '', 
  className = '',
  icon = null,
  error = '',
  ...props 
}) => {
  return (
    <div className="w-full">
      <div className="relative">
        {icon && (
          <div className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400">
            {icon}
          </div>
        )}
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`input-field ${icon ? 'pl-14' : ''} ${error ? 'border-danger' : ''} ${className}`}
          {...props}
        />
      </div>
      {error && (
        <p className="text-danger text-sm mt-1 ml-4">{error}</p>
      )}
    </div>
  );
};

export default Input;
