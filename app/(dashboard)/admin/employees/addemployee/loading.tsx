/**
 * Loading skeleton for Add Employee page
 * Shows immediately while data is being fetched for better perceived performance
 */

export default function Loading() {
  return (
    <div className="w-full min-w-0 animate-pulse">
      {/* Back button skeleton */}
      <div className="flex items-center gap-4 mb-3">
        <div className="h-8 w-8 bg-gray-200 rounded"></div>
        <div className="h-6 w-16 bg-gray-200 rounded"></div>
      </div>

      {/* Title skeleton */}
      <div className="mb-4">
        <div className="h-8 w-48 bg-gray-200 rounded"></div>
      </div>

      {/* Form container skeleton */}
      <div className="bg-white rounded-lg shadow-md p-6">
        {/* Progress bar skeleton */}
        <div className="mb-6">
          <div className="h-2 bg-gray-200 rounded-full"></div>
        </div>

        {/* Form fields skeleton - Grid layout matching StepOne */}
        <div className="space-y-6">
          {/* Profile image skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <div className="h-4 w-32 bg-gray-200 rounded"></div>
              <div className="h-32 w-32 bg-gray-200 rounded-full"></div>
            </div>
          </div>

          {/* Form fields grid skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="space-y-2">
                <div className="h-4 w-24 bg-gray-200 rounded"></div>
                <div className="h-10 w-full bg-gray-200 rounded"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Action buttons skeleton */}
        <div className="flex items-center justify-end pt-4 border-t mt-6">
          <div className="flex items-center gap-4">
            <div className="h-10 w-20 bg-gray-200 rounded"></div>
            <div className="h-10 w-24 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
