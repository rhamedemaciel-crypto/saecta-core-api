import { Skill } from './skill.schema';

describe('Skill', () => {
  it('should be defined', () => {
    expect(new Skill()).toBeDefined();
  });
});
