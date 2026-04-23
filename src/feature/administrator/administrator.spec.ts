import { Administrator } from './administrator.schema';

describe('Administrator', () => {
  it('should be defined', () => {
    expect(new Administrator()).toBeDefined();
  });
});
