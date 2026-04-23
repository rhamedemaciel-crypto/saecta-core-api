import { Broker } from './broker.schema';

describe('Broker', () => {
  it('should be defined', () => {
    expect(new Broker()).toBeDefined();
  });
});
