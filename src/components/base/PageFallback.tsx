export default function PageFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white">
      <div className="flex items-center gap-3">
        <span className="h-6 w-6 animate-spin rounded-full border-2 border-red-600 border-t-transparent" />
        <span className="text-sm text-gray-600">Loading - </span>
      </div>
    </div>
  );
}