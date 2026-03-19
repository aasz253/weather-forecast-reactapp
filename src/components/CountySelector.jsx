import { motion } from 'framer-motion';

function CountySelector({ counties, selectedCounty, onSelect, weather, isWorld = false }) {
  return (
    <motion.div
      className="county-selector"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.2 }}
    >
      <div className="county-grid">
        {counties.map((county, index) => (
          <motion.button
            key={`${county.name}-${index}`}
            className={`county-btn ${selectedCounty?.name === county.name ? 'selected' : ''}`}
            onClick={() => onSelect(county)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.02 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {county.name}
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}

export default CountySelector;
