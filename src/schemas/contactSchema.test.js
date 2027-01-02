import { contactSchema } from './contactSchema';

describe('contact name validation', () => {
  test.each(['Дімон Іваненко', "О'Connor", 'Anne-Marie'])(
    'accepts the name "%s"',
    name => {
      expect(contactSchema.isValidSync({ name })).toBe(true);
    }
  );

  test('rejects digits in a name', () => {
    expect(contactSchema.isValidSync({ name: 'Іван2' })).toBe(false);
  });
});
