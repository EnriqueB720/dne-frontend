import { identicon } from '@/shared/lib/identicon';

describe('identicon', () => {
  it('is stable, mirrored and never nearly blank', () => {
    for (const n of ['Catering Gourmet CR', 'DJ Mauricio', 'Eventos del Valle', 'Limpieza Total CR', 'x']) {
      const a = identicon(n);
      expect(identicon(n)).toEqual(a);
      for (const row of a.cells) {
        expect(row[0]).toBe(row[4]);
        expect(row[1]).toBe(row[3]);
      }
      expect(a.cells.flat().filter(Boolean).length).toBeGreaterThanOrEqual(6);
    }
  });

  it('gives different businesses different looks', () => {
    expect(identicon('Catering Gourmet CR')).not.toEqual(identicon('DJ Mauricio'));
  });
});
