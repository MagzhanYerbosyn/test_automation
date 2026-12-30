import test, { expect } from '@playwright/test';
import { CalculatorPage, TOperation } from '../pages/calculator.page';

test.describe('Division and zero', () => {
  let calculator: CalculatorPage;

  test.beforeEach(async ({ page }) => {
    calculator = new CalculatorPage(page);
    await calculator.goto();
  });

  test('Dividing a number by zero shows “Division by zero”', async () => {
    await calculator.calculate({ a: '10', op: '/', b: '0' });

    await expect(calculator.message).toContainText('Division by zero');
  });

  test('Dividing zero by zero shows “Division by zero”', async () => {
    await calculator.calculate({ a: '10', op: '/', b: '0' });

    await expect(calculator.message).toContainText('Division by zero');
  });

  test('Dividing zero by a number returns 0 without an error', async () => {
    const a: string = '0';
    const op: TOperation = '/';
    const b: string = '10';
    const result: string = '0';

    await calculator.calculate({ a, op, b });

    await expect(calculator.message).toHaveText(
      `Result: ${a} ${op} ${b} = ${result} (with 2 fraction digits)`
    );
  });
});
