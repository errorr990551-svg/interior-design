import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import ConsultationLink from './ConsultationLink';

// Enlarged view of one portfolio render.
export default function ImageModal({ image, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    if (image) ref.current?.showModal();
  }, [image]);

  if (!image) return null;

  return (
    <dialog
      ref={ref}
      aria-label={image.caption}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && ref.current.close()}
      className="m-auto w-[min(72rem,calc(100vw-1.5rem))] max-w-none max-h-[94dvh] overflow-y-auto bg-[#111] text-white border border-white/20 backdrop:bg-black/85"
    >
      <button
        type="button"
        onClick={() => ref.current.close()}
        className="absolute top-3 right-3 z-10 p-2.5 bg-black/70 hover:bg-black border border-white/30 rounded-full cursor-pointer"
        aria-label="Close"
      >
        <X className="w-5 h-5" />
      </button>
      <img src={image.src} width={image.width} height={image.height} alt={image.alt} className="w-full h-auto max-h-[75dvh] object-contain bg-neutral-900" />
      <div className="p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <p className="text-sm text-neutral-300 leading-relaxed">{image.caption}</p>
        <div className="shrink-0" onClickCapture={() => ref.current.close()}>
          <ConsultationLink className="w-full bg-amber-400 hover:bg-amber-300 text-black px-7 py-3.5" />
        </div>
      </div>
    </dialog>
  );
}
