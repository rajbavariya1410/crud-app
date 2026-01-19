/**
 * Reusable Card Component
 * @param {ReactNode} children - Card content
 * @param {string} className - Additional CSS classes
 * @param {object} props - Additional div props
 */
const Card = ({ children, className = '', ...props }) => {
  return (
    <div
      className={`bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-200 dark:border-gray-700 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
