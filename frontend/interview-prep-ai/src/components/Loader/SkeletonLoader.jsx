import React from "react";

const SkeletonLoader = () => {
  return (
    <div className="space-y-6">

      {/* 🔹 Card 1 */}
      <div role="status" className="animate-pulse space-y-4 max-w-3xl">
        {/* Title */}
        <div className="h-6 bg-gray-200 rounded w-1/2 dark:bg-gray-700"></div>

        {/* Lines */}
        <div className="space-y-2">
          <div className="h-3 bg-gray-200 rounded w-full dark:bg-gray-700"></div>
          <div className="h-3 bg-gray-200 rounded w-11/12 dark:bg-gray-700"></div>
          <div className="h-3 bg-gray-200 rounded w-10/12 dark:bg-gray-700"></div>
        </div>

        {/* Footer lines */}
        <div className="space-y-2 pt-2">
          <div className="h-2.5 bg-gray-300 rounded w-3/4 dark:bg-gray-600"></div>
          <div className="h-2.5 bg-gray-300 rounded w-2/3 dark:bg-gray-600"></div>
          <div className="h-2.5 bg-gray-300 rounded w-1/2 dark:bg-gray-600"></div>
        </div>
      </div>

      {/* 🔹 Card 2 */}
      <div role="status" className="animate-pulse space-y-4 max-w-3xl">
        <div className="h-5 bg-gray-200 rounded w-1/3 dark:bg-gray-700"></div>

        <div className="space-y-2">
          <div className="h-3 bg-gray-200 rounded w-full dark:bg-gray-700"></div>
          <div className="h-3 bg-gray-200 rounded w-5/6 dark:bg-gray-700"></div>
          <div className="h-3 bg-gray-200 rounded w-4/6 dark:bg-gray-700"></div>
        </div>

        <div className="space-y-2 pt-2">
          <div className="h-2.5 bg-gray-300 rounded w-2/3 dark:bg-gray-600"></div>
          <div className="h-2.5 bg-gray-300 rounded w-1/2 dark:bg-gray-600"></div>
        </div>
      </div>

      {/* 🔹 Card 3 */}
      <div role="status" className="animate-pulse space-y-4 max-w-3xl">
        <div className="h-6 bg-gray-200 rounded w-2/5 dark:bg-gray-700"></div>

        <div className="space-y-2">
          <div className="h-3 bg-gray-200 rounded w-full dark:bg-gray-700"></div>
          <div className="h-3 bg-gray-200 rounded w-10/12 dark:bg-gray-700"></div>
          <div className="h-3 bg-gray-200 rounded w-8/12 dark:bg-gray-700"></div>
        </div>

        <div className="space-y-2 pt-2">
          <div className="h-2.5 bg-gray-300 rounded w-3/5 dark:bg-gray-600"></div>
          <div className="h-2.5 bg-gray-300 rounded w-2/5 dark:bg-gray-600"></div>
        </div>
      </div>

    </div>
  );
};

export default SkeletonLoader;