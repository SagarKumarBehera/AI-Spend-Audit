# Testing Strategy

## Unit Tests (Vitest)
The most critical part of the application to test is the `Audit Engine`. We use Vitest to run a suite of deterministic tests.

### Key Test Cases:
1. **Cursor Solo Downgrade**: Ensure a single user on a Business plan is recommended the Pro plan.
2. **ChatGPT Team Minimum**: Ensure a single user on a Team plan is recommended the Plus plan.
3. **Claude Team Threshold**: Ensure teams < 5 on a Team plan are flagged for optimization.
4. **Total Savings Accuracy**: Verify that `totalPotentialSavings` matches the sum of individual recommendations.

## E2E Tests (Playwright)
- **Form Persistence**: Verify that entering data, refreshing, and returning preserves the state.
- **Conversion Flow**: Verify that the "Credex CTA" appears only when savings > $500.

## Running Tests
```bash
npm run test
```
