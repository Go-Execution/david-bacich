export type PictureVariant = 'normal' | 'original';

interface VariantToggleProps {
  value: PictureVariant;
  onChange: (next: PictureVariant) => void;
  compact?: boolean;
  productSlug?: string;
}

export function VariantToggle({
  value,
  onChange,
  compact = false,
  productSlug,
}: VariantToggleProps) {
  return (
    <div
      role="group"
      aria-label="Select picture variant"
      className={`inline-flex w-full rounded-full border border-[#121215]/12 bg-[#F6F5F0] p-1 ${
        compact ? 'text-[10px]' : 'text-[11px]'
      }`}
      onClick={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        aria-pressed={value === 'normal'}
        data-agent={productSlug ? `variant-normal-${productSlug}` : undefined}
        onClick={(e) => {
          e.stopPropagation();
          onChange('normal');
        }}
        className={`flex-1 rounded-full font-bold transition duration-200 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#1F44D8] focus-visible:outline-none ${
          compact ? 'px-2.5 py-1' : 'px-3 py-1.5'
        } ${
          value === 'normal'
            ? 'bg-[#1F44D8] text-white shadow-xs'
            : 'text-[#5A5852] hover:text-[#121215]'
        }`}
      >
        Normal Picture
      </button>

      <button
        type="button"
        aria-pressed={value === 'original'}
        data-agent={productSlug ? `variant-original-${productSlug}` : undefined}
        onClick={(e) => {
          e.stopPropagation();
          onChange('original');
        }}
        className={`flex-1 rounded-full font-bold transition duration-200 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#1F44D8] focus-visible:outline-none ${
          compact ? 'px-2.5 py-1' : 'px-3 py-1.5'
        } ${
          value === 'original'
            ? 'bg-[#121215] text-white shadow-xs'
            : 'text-[#5A5852] hover:text-[#121215]'
        }`}
      >
        Original Picture
      </button>
    </div>
  );
}
