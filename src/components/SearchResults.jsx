import { motion } from 'framer-motion';
import { FiMapPin } from 'react-icons/fi';

function SearchResults({ results, onSelect, onClose }) {
  return (
    <motion.div
      className="search-results"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
    >
      {results.map((result, index) => (
        <motion.div
          key={`${result.id}-${index}`}
          className="search-result-item"
          onClick={() => onSelect(result)}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.05 }}
          whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
        >
          <FiMapPin className="result-icon" />
          <div className="result-info">
            <div className="result-name">{result.name}</div>
            <div className="result-country">
              {result.region && `${result.region}, `}{result.country}
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}

export default SearchResults;
