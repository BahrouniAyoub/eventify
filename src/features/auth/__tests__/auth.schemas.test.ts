import { loginSchema, signupSchema } from '../schemas/auth.schemas';

describe('auth schemas', () => {
  it('accepts valid login credentials', () => {
    expect(loginSchema.safeParse({ email: 'user@example.com', password: 'secret12' }).success).toBe(true);
  });

  it('rejects invalid signup email', () => {
    expect(signupSchema.safeParse({ fullName: 'Ada', email: 'bad', password: 'secret12' }).success).toBe(false);
  });
});
