import { demoBrands, getBrand } from '@/white-label';

describe('white-label brands', () => {
  it('provides two demonstration brands', () => {
    expect(Object.keys(demoBrands)).toEqual(['aurora', 'brisa']);
  });

  it('returns Aurora as the default brand', () => {
    expect(getBrand().name).toBe('Aurora Store');
  });

  it('keeps brand-specific visual decisions centralized', () => {
    expect(getBrand('aurora').colors.primary).not.toBe(getBrand('brisa').colors.primary);
    expect(getBrand('aurora').radii.interactive).not.toBe(getBrand('brisa').radii.interactive);
  });
});
