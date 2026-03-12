function LoadingSkeleton({ className = "" }) {
  return <div className={`skeleton rounded-2xl ${className}`.trim()} />;
}

export default LoadingSkeleton;
