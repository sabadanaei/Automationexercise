type UserRegistrationInput = {
  firstName?: string;
  lastName?: string;
};

type UserRegistrationData = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
};

function randomSuffix(): string {
  return `${Date.now()}-${Math.floor(Math.random() * 10_000)}`;
}

export function buildRegistrationData(input: UserRegistrationInput = {}): UserRegistrationData {
  const firstName = input.firstName ?? "Auto";
  const lastName = input.lastName ?? "Tester";
  const suffix = randomSuffix();

  return {
    firstName,
    lastName,
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}.${suffix}@mail.test`,
    password: `Pwd-${suffix}`,
  };
}
