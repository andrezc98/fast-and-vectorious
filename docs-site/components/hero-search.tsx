'use client';
import { Search } from 'lucide-react';
import { useSearchContext } from 'fumadocs-ui/contexts/search';

// Large search field for the landing page; opens the same dialog as ⌘K.
export function HeroSearch({ label }: { label: string }) {
  const { setOpenSearch, enabled } = useSearchContext();
  if (!enabled) return null;
  return (
    <button type="button" className="fv-search" onClick={() => setOpenSearch(true)}>
      <Search aria-hidden="true" />
      <span>{label}</span>
      <kbd>⌘ K</kbd>
    </button>
  );
}
