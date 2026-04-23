import { Student } from './student.schema';

describe('Student', () => {
  it('should be defined', () => {
    expect(new Student()).toBeDefined();
  });
});
