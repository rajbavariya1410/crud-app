/**
 * Empty State Component
 * Displays when no users are found
 */
const EmptyState = ({ message = 'No users found', searchQuery = '' }) => {
  return (
    <div className="text-center py-16 px-4">
      <div className="max-w-md mx-auto">
        {/* Icon */}
        <div className="mx-auto flex items-center justify-center h-24 w-24 rounded-full bg-gray-100 dark:bg-gray-800 mb-6">
          <svg
            className="h-12 w-12 text-gray-400 dark:text-gray-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
        </div>

        {/* Message */}
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          {searchQuery ? 'No results found' : message}
        </h3>
        <p className="text-gray-500 dark:text-gray-400">
          {searchQuery
            ? `No users match "${searchQuery}". Try a different search term.`
            : 'Get started by creating a new user.'}
        </p>
      </div>
    </div>
  );
};

export default EmptyState;
