import { motion } from 'framer-motion';

const Card = ({ children, className = '', onClick = null, hover = true }) => {
  return (
    <motion.div
      className={`bg-cardWhite rounded-xl shadow-lg p-6 ${hover ? 'hover:shadow-xl cursor-pointer' : ''} ${className}`}
      onClick={onClick}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={hover ? { y: -5 } : {}}
    >
      {children}
    </motion.div>
  );
};

export default Card;
