import { motion } from 'framer-motion';

const Timeline = ({ steps, currentStep }) => {
  return (
    <div className="flex items-center justify-between w-full px-4 py-6">
      {steps.map((step, index) => (
        <div key={index} className="flex flex-col items-center flex-1">
          <motion.div
            className={`w-16 h-16 rounded-full flex items-center justify-center mb-2 ${
              index <= currentStep 
                ? 'bg-primary text-white' 
                : 'bg-gray-200 text-gray-400'
            }`}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: index * 0.1 }}
          >
            {step.icon}
          </motion.div>
          <p className={`text-xs text-center font-semibold ${
            index <= currentStep ? 'text-primary' : 'text-gray-400'
          }`}>
            {step.label}
          </p>
          
          {index < steps.length - 1 && (
            <div className="absolute left-[calc(50%+2rem)] w-[calc(25%-2rem)] h-1 top-8">
              <div className={`h-full ${
                index < currentStep ? 'bg-primary' : 'bg-gray-200'
              }`} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Timeline;
