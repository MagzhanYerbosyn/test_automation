import test, { expect } from '@playwright/test';
import { CalculatorPage, TOperation } from '../pages/calculator.page';

test.describe('Too large / small numbers', () => {
  let calculator: CalculatorPage;

  test.beforeEach(async ({ page }) => {
    calculator = new CalculatorPage(page);
    await calculator.goto();
  });

  test('Result above the upper limit shows “+Infinity”', async () => {
    const a: string = '1e308';
    const op: TOperation = '*';
    const b: string = '10';
    const expected: string = '+Infinity';

    await calculator.calculate({ a, op, b });

    await expect(calculator.message).toContainText(expected);
  });

  test('Result below the lower limit shows “-Infinity”', async () => {
    const a: string = '-1e308';
    const op: TOperation = '*';
    const b: string = '10';
    const expected: string = '-Infinity';

    await calculator.calculate({ a, op, b });

    await expect(calculator.message).toContainText(expected);
  });

  test('Result too close to zero shows “Machine zero”', async () => {
    const a: string = '1e-308';
    const op: TOperation = '/';
    const b: string = '1e100';
    const expected: string = 'Machine zero';

    await calculator.calculate({ a, op, b });

    await expect(calculator.message).toContainText(expected);
  });
});
