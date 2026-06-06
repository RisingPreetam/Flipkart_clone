export function SkeletonLine({ width = 'w-full', height = 'h-4', className = '' }) {
  return <div className={`skeleton ${width} ${height} ${className}`} />;
}

export function SkeletonProductCard() {
  return (
    <div className="card p-4 space-y-3 animate-fade-in">
      <div className="skeleton w-full aspect-square rounded" />
      <SkeletonLine width="w-3/4" />
      <SkeletonLine width="w-1/2" height="h-3" />
      <div className="flex gap-2">
        <SkeletonLine width="w-20" />
        <SkeletonLine width="w-16" />
      </div>
      <SkeletonLine width="w-24" height="h-3" />
    </div>
  );
}

export function SkeletonProductDetail() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fade-in">
      <div className="space-y-4">
        <div className="skeleton w-full aspect-square rounded" />
        <div className="flex gap-2">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="skeleton w-16 h-16 rounded" />
          ))}
        </div>
      </div>
      <div className="space-y-4">
        <SkeletonLine width="w-3/4" height="h-6" />
        <SkeletonLine width="w-1/2" height="h-4" />
        <SkeletonLine width="w-1/3" height="h-8" />
        <SkeletonLine />
        <SkeletonLine />
        <SkeletonLine width="w-2/3" />
      </div>
    </div>
  );
}

export function SkeletonCartItem() {
  return (
    <div className="flex gap-4 p-4 card animate-fade-in">
      <div className="skeleton w-24 h-24 rounded" />
      <div className="flex-1 space-y-2">
        <SkeletonLine width="w-3/4" />
        <SkeletonLine width="w-1/2" height="h-3" />
        <SkeletonLine width="w-1/4" />
      </div>
    </div>
  );
}

export default function Skeleton({ type = 'line', count = 1, ...props }) {
  const components = {
    line: SkeletonLine,
    'product-card': SkeletonProductCard,
    'product-detail': SkeletonProductDetail,
    'cart-item': SkeletonCartItem,
  };

  const Component = components[type] || SkeletonLine;

  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <Component key={i} {...props} />
      ))}
    </>
  );
}
