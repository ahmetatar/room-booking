import type { FullResult, Reporter, TestCase, TestResult } from '@playwright/test/reporter';

/**
 * Fails the run unless a test ran and every test passed. Playwright passes a run whose tests were skipped
 * (test.skip, test.fixme); acproof needs the exit code to say the AC's tests ran and passed.
 */
export default class StrictReporter implements Reporter {
  private passed = 0;
  private notPassed = 0;

  onTestEnd(_test: TestCase, result: TestResult) {
    if (result.status === 'passed') this.passed++;
    else this.notPassed++;
  }

  onEnd(result: FullResult) {
    if (result.status === 'passed' && (this.passed === 0 || this.notPassed > 0)) {
      console.error(`strict-reporter: ${this.passed} passed, ${this.notPassed} skipped or not run: the run fails`);
      return { status: 'failed' as const };
    }
  }
}
