interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  totpSecret: string | null;
  isTotpEnabled: boolean;
  backupCodes: string[];
  createdAt: Date;
}

const users: Map<string, User> = new Map();

export function createUser(
  id: string,
  email: string,
  hashedPassword: string,
  name: string
): User {
  const user: User = {
    id,
    email,
    password: hashedPassword,
    name,
    totpSecret: null,
    isTotpEnabled: false,
    backupCodes: [],
    createdAt: new Date(),
  };
  users.set(id, user);
  return user;
}

export function findUserByEmail(email: string): User | undefined {
  for (const user of users.values()) {
    if (user.email === email) return user;
  }
  return undefined;
}

export function findUserById(id: string): User | undefined {
  return users.get(id);
}

export function updateUser(id: string, data: Partial<User>): User | undefined {
  const user = users.get(id);
  if (!user) return undefined;
  Object.assign(user, data);
  return user;
}
