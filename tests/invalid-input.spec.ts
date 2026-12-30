import test, { expect } from '@playwright/test';
import { CalculatorPage } from '../pages/calculator.page';

const cases = [
  { name: 'A is empty', a: '', b: '2', frac: '2' },
  { name: 'B is empty', a: '10', b: '', frac: '2' },
  { name: 'A is text', a: 'abc', b: '2', frac: '2' },
  { name: 'B is text', a: '10', b: 'abc', frac: '2' },
  { name: 'Frac is empty', a: '10', b: '2', frac: '' },
  { name: 'Frac is text', a: '10', b: '2', frac: 'abc' },
];

test.describe('Invalid input', () => {
  let calculator: CalculatorPage;

  test.beforeEach(async ({ page }) => {
    calculator = new CalculatorPage(page);
    await calculator.goto();
  });

  for (const { name, a, b, frac } of cases) {
    test(`${name}: shows a message`, async () => {
      await calculator.calculate({ a, op: '+', b, frac });
      await expect(calculator.message).toBeVisible();
    });
  }

  test('No operation selected', async () => {
    await calculator.calculate({ a: '10', b: '2' });

    await expect(calculator.message).toHaveText('Please, sepect the operation.');
  });
});
