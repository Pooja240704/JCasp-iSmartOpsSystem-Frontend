/**
 * Loading skeleton for Add/Edit Gender page
 * Shows immediately while data is being fetched
 */

export default function Loading() {
    return (
      <div className="w-full min-w-0 animate-pulse">
        {/* Back button skeleton */}
        <div className="flex items-center gap-4 mb-3">
          <div className="h-8 w-8 bg-gray-200 rounded"></div>
          <div className="h-6 w-24 bg-gray-200 rounded"></div>
        </div>
  
        {/* Title skeleton */}
        <div className="mb-4">
          <div className="h-8 w-40 bg-gray-200 rounded"></div>
        </div>
  
        {/* Form container skeleton */}
        <div className="bg-white rounded-lg shadow-md p-6">
          {/* Form fields skeleton */}
          <div className="space-y-4">
            {/* Gender ID field */}
            <div className="space-y-2">
              <div className="h-4 w-32 bg-gray-200 rounded"></div>
              <div className="h-10 w-full bg-gray-200 rounded"></div>
            </div>
  
            {/* Gender Name field */}
            <div className="space-y-2">
              <div className="h-4 w-32 bg-gray-200 rounded"></div>
              <div className="h-10 w-full bg-gray-200 rounded"></div>
            </div>
  
            {/* Status field */}
            <div className="space-y-2">
              <div className="h-4 w-24 bg-gray-200 rounded"></div>
              <div className="h-10 w-48 bg-gray-200 rounded"></div>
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
  