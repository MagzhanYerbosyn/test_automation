import test, { expect } from '@playwright/test';
import { CalculatorPage } from '../pages/calculator.page';

test.describe('“Next” options', () => {
  let calculator: CalculatorPage;

  test.beforeEach(async ({ page }) => {
    calculator = new CalculatorPage(page);
    await calculator.goto();
  });

  test('“Save” keeps the submitted values in all fields', async () => {
    await calculator.calculate({ a: '10', op: '*', b: '2', frac: '3', next: 'save' });

    await expect(calculator.message).toContainText('Result:');

    await expect(calculator.inputA).toHaveValue('10');
    await expect(calculator.inputB).toHaveValue('2');
    await expect(calculator.inputFrac).toHaveValue('3');
    await expect(calculator.operation('*')).toBeChecked();
  });

  test('“Clear” returns all fields to their default state', async () => {
    await calculator.calculate({ a: '10', op: '+', b: '2', next: 'clear' });
    await expect(calculator.message).toContainText('Result:');

    await expect(calculator.inputA).toHaveValue('');
    await expect(calculator.inputB).toHaveValue('');
    await expect(calculator.inputFrac).toHaveValue('');
    await expect(calculator.selectedOp).toHaveCount(0);
  });

  test('“Surprise me!” fills all fields with valid random values', async () => {
    await calculator.calculate({ a: '10', op: '+', b: '2', next: 'surprise' });
    await expect(calculator.message).toContainText('Result:');

    await expect(calculator.inputA).not.toHaveValue('');
    await expect(calculator.inputB).not.toHaveValue('');
    await expect(calculator.inputFrac).not.toHaveValue('');

    const a = Number(await calculator.inputA.inputValue());
    const b = Number(await calculator.inputB.inputValue());
    const frac = Number(await calculator.inputFrac.inputValue());

    expect(a).not.toBeNaN();
    expect(b).not.toBeNaN();
    expect(Number.isInteger(frac)).toBe(true);
    expect(frac).toBeGreaterThanOrEqual(0);
    await expect(calculator.selectedOp).toHaveCount(1);
  });

  test('“Surprise me!” gives different values on each run', async () => {
    await calculator.calculate({ a: '10', op: '+', b: '2', next: 'surprise' });
    await expect(calculator.message).toContainText('Result:');

    const firstA = await calculator.inputA.inputValue();
    const firstB = await calculator.inputB.inputValue();

    await calculator.goto();
    await calculator.calculate({ a: '10', op: '+', b: '2', next: 'surprise' });

    await expect(calculator.message).toContainText('Result:');

    await expect(calculator.inputA).not.toHaveValue(firstA);
    await expect(calculator.inputB).not.toHaveValue(firstB);
  });
});
