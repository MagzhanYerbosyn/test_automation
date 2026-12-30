import test, { expect } from '@playwright/test';
import { CalculatorPage, TOperation } from '../pages/calculator.page';

test.describe('Fraction digits and rounding', () => {
  let calculator: CalculatorPage;

  test.beforeEach(async ({ page }) => {
    calculator = new CalculatorPage(page);
    await calculator.goto();
  });

  test('Result is rounded down when the next digit is below 5', async () => {
    const a: string = '10';
    const op: TOperation = '/';
    const b: string = '3';
    const result: string = '3.33';
    const frac: string = '2';

    await calculator.calculate({ a, op, b, frac });

    await expect(calculator.message).toHaveText(
      `Result: ${a} / ${b} = ${result} (with ${frac} fraction digits)`
    );
  });

  test('Result is rounded up when the next digit is above or equal 5', async () => {
    const a: string = '20';
    const op: TOperation = '/';
    const b: string = '3';
    const result: string = '6.67';
    const frac: string = '2';

    await calculator.calculate({ a, op, b, frac });

    await expect(calculator.message).toHaveText(
      `Result: ${a} / ${b} = ${result} (with ${frac} fraction digits)`
    );
  });

  test('Frac = 0 returns a whole number', async () => {
    const a: string = '20';
    const op: TOperation = '/';
    const b: string = '3';
    const result: string = '7';
    const frac: string = '0';

    await calculator.calculate({ a, op, b, frac });

    await expect(calculator.message).toHaveText(
      `Result: ${a} / ${b} = ${result} (with ${frac} fraction digits)`
    );
  });
});
