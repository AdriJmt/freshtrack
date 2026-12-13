import { remainingQuantity } from './product-quantity';
describe('Quantités disponibles', () => {
  it('retire uniquement les articles consommés des réserves', () => {
    expect(remainingQuantity({ quantity: 5, consumedQuantity: 2 })).toBe(3);
    expect(remainingQuantity({ quantity: 5, consumedQuantity: 5 })).toBe(0);
    expect(remainingQuantity({})).toBe(1);
  });
});
