import { Question } from './question.schema';

describe('Question', () => {
  it('should be defined', () => {
    expect(new Question()).toBeDefined();
  });
});
