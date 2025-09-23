import { createCard, listCards, toggleFreeze } from '@/src/services/api/cards';
import { api } from '@/src/services/api/client';

jest.mock('@/src/services/api/client', () => ({
  api: {
    get: jest.fn(),
    post: jest.fn(),
    patch: jest.fn(),
  },
}));

describe('cards api (unit, mocked transport)', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('lists initial cards', async () => {
    (api.get as jest.Mock).mockResolvedValueOnce([
      { id: 'c1', holderName: 'Mark Henry', number: '1111', expiry: '12/20', cvv: '123', isFrozen: false, createdAt: '', updatedAt: '' },
    ]);
    const cards = await listCards();
    expect(api.get).toHaveBeenCalledWith('/cards');
    expect(Array.isArray(cards)).toBe(true);
    expect(cards.length).toBeGreaterThanOrEqual(1);
  });

  it('creates a new card with randomized details', async () => {
    (api.post as jest.Mock).mockResolvedValueOnce({
      id: 'X', holderName: 'Test User', number: '0000 0000 0000 0000', expiry: '01/30', cvv: '123', isFrozen: false, createdAt: '', updatedAt: ''
    });
    const created = await createCard('Test User');
    expect(api.post).toHaveBeenCalledWith('/cards', expect.objectContaining({ holderName: 'Test User' }));
    expect(created.holderName).toBe('Test User');
    expect(created.number).toMatch(/^\d{4} \d{4} \d{4} \d{4}$/);
    expect(created.expiry).toMatch(/^\d{2}\/\d{2}$/);
    expect(created.cvv).toMatch(/^\d{3}$/);
  });

  it('toggles freeze on a card', async () => {
    (api.patch as jest.Mock).mockResolvedValueOnce({ id: 'c1', isFrozen: true });
    const updated = await toggleFreeze('c1');
    expect(api.patch).toHaveBeenCalledWith('/cards/c1/toggle-freeze');
    expect(updated?.isFrozen).toBe(true);
  });
});


