import { Client } from './client.schema';

describe('Client', () => {
  it('should be defined', () => {
    expect(new Client()).toBeDefined();
  });
});
