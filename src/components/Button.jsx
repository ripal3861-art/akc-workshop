import { motion } from 'framer-motion';

const Button = ({ 
  children, 
  onClick, 
  type = 'button', 
  variant = 'primary', 
  className = '',
  disabled = false,
  icon = null
}) => {
  const baseClasses = 'rounded-full font-semibold transition-all duration-200 flex items-center justify-center gap-2';
  
  const variants = {
    primary: 'bg-primary text-white py-4 px-8 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95',
    secondary: 'bg-white text-primary py-3 px-6 shadow-md hover:shadow-lg hover:scale-105 active:scale-95',
    danger: 'bg-danger text-white py-3 px-6 shadow-md hover:shadow-lg hover:scale-105 active:scale-95',
    success: 'bg-success text-white py-3 px-6 shadow-md hover:shadow-lg hover:scale-105 active:scale-95',
    outline: 'bg-transparent border-2 border-primary text-primary py-3 px-6 hover:bg-primary hover:text-white'
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variants[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
      whileHover={!disabled ? { scale: 1.05 } : {}}
      whileTap={!disabled ? { scale: 0.95 } : {}}
    >
      {icon && <span>{icon}</span>}
      {children}
    </motion.button>
  );
};

export default Button;
