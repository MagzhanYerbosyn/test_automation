import test, { expect } from '@playwright/test';
import { CalculatorPage, TOperation } from '../pages/calculator.page';

test.describe('Basic operations with valid numbers', () => {
  let calculator: CalculatorPage;

  test.beforeEach(async ({ page }) => {
    calculator = new CalculatorPage(page);
    await calculator.goto();
  });

  test('Addition returns the correct sum', async ({ page }) => {
    const a: string = '10';
    const b: string = '2';
    const op: TOperation = '+';
    const result: string = '12';

    await calculator.calculate({ a, b, op });

    await expect(calculator.message).toHaveText(
      `Result: ${a} ${op} ${b} = ${result} (with 2 fraction digits)`
    );
  });

  test('Subtraction returns the correct difference', async ({ page }) => {
    const a: string = '10';
    const b: string = '2';
    const op: TOperation = '-';
    const result: string = '8';

    await calculator.calculate({ a, b, op });

    await expect(calculator.message).toHaveText(
      `Result: ${a} ${op} ${b} = ${result} (with 2 fraction digits)`
    );
  });

  test('Multiplication returns the correct product', async ({ page }) => {
    const a: string = '10';
    const b: string = '2';
    const op: TOperation = '*';
    const result: string = '20';

    await calculator.calculate({ a, b, op });

    await expect(calculator.message).toHaveText(
      `Result: ${a} ${op} ${b} = ${result} (with 2 fraction digits)`
    );
  });

  test('Division returns the correct quotient', async ({ page }) => {
    const a: string = '10';
    const b: string = '2';
    const op: TOperation = '/';
    const result: string = '5';

    await calculator.calculate({ a, b, op });

    await expect(calculator.message).toHaveText(
      `Result: ${a} ${op} ${b} = ${result} (with 2 fraction digits)`
    );
  });

  test('Negative numbers are calculated correctly', async ({ page }) => {
    const a: string = '-10';
    const b: string = '2';
    const op: TOperation = '+';
    const result: string = '-8';

    await calculator.calculate({ a, b, op });

    await expect(calculator.message).toHaveText(
      `Result: ${a} ${op} ${b} = ${result} (with 2 fraction digits)`
    );
  });

  test('Decimal numbers are calculated correctly', async ({ page }) => {
    const a: string = '1.5';
    const b: string = '2.25';
    const op: TOperation = '+';
    const result: string = '3.75';

    await calculator.calculate({ a, b, op });

    await expect(calculator.message).toHaveText(
      `Result: ${a} ${op} ${b} = ${result} (with 2 fraction digits)`
    );
  });
});
