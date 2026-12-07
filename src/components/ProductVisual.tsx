import { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

interface ProductVisualProps {
  image: string;
  name: string;
}

export function ProductVisual({ image, name }: ProductVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (image && !imgFailed) {
    return (
      <div className="relative w-full h-full overflow-hidden bg-[#F2F1EC]">
        <img
          src={image}
          alt={name}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#0E5A36]/15 to-[#F2B705]/20 p-4 text-center">
      <UtensilsCrossed className="w-7 h-7 text-[#0E5A36]" />
      <span className="text-xs font-semibold text-[#141A16]">{name}</span>
    </div>
  );
}
