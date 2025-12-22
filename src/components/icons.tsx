import { Bus } from 'lucide-react';
import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <div className="flex items-center gap-2" {...props}>
      <div className="bg-primary p-2 rounded-md">
        <Bus className="h-6 w-6 text-primary-foreground" />
      </div>
      <span className="text-xl font-bold font-headline">PutturBusFinder</span>
    </div>
  );
}
