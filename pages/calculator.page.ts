import { Locator, Page } from '@playwright/test';

export type TOperation = '+' | '-' | '*' | '/';
export type TNextAction = 'save' | 'clear' | 'surprise';

export type TCalculation = {
  a: string;
  b: string;
  frac?: string;
  op?: TOperation;
  next?: TNextAction;
};

export class CalculatorPage {
  readonly page: Page;
  readonly inputA: Locator;
  readonly inputB: Locator;
  readonly inputFrac: Locator;
  readonly selectedOp: Locator;
  readonly nextSelect: Locator;
  readonly goButton: Locator;
  readonly message: Locator;

  constructor(page: Page) {
    this.page = page;
    this.inputA = page.locator('input[name="a"]');
    this.inputB = page.locator('input[name="b"]');
    this.inputFrac = page.locator('input[name="f"]');
    this.selectedOp = page.locator('input[name="op"]:checked');
    this.nextSelect = page.locator('select[name="next"]');
    this.goButton = page.locator('input[type="submit"]');
    this.message = page.locator('b');
  }

  operation(op: TOperation): Locator {
    return this.page.locator(`input[name="op"][value="${op}"]`);
  }

  async goto() {
    await this.page.goto(process.env.PAGE_URL!);
  }

  async calculate({ a, b, frac = '2', op, next = 'save' }: TCalculation) {
    await this.inputA.fill(a);
    await this.inputB.fill(b);
    await this.inputFrac.fill(frac);

    if (op) {
      await this.operation(op).check();
    }

    await this.nextSelect.selectOption(next);
    await this.goButton.click();
  }
}
