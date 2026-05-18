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

/** Mirrors the live `/signup` “Enter Account Information” + “Address Information” form shape. */
export type FullSignupProfile = {
  /** Shown on step 1 (“New User Signup!”) and carried into account name. */
  displayName: string;
  title: "Mr" | "Mrs";
  password: string;
  day: string;
  month: string;
  year: string;
  addressFirstName: string;
  addressLastName: string;
  street: string;
  /** Must match an `<option>` label on the site (Iran is not listed on automationexercise.com). */
  countryOptionLabel: string;
  state: string;
  city: string;
  zipcode: string;
  mobile: string;
};

/**
 * Recorded from the live site (Mrs. Saba / Semnan flow). Country is India because
 * the storefront only offers: India, United States, Canada, Australia, Israel, New Zealand, Singapore.
 */
export const mrsSabaFullSignupExample: FullSignupProfile = {
  displayName: "Saba",
  title: "Mrs",
  password: "123456",
  day: "19",
  month: "July",
  year: "1995",
  addressFirstName: "saba",
  addressLastName: "danaei",
  street: "15 Shohada Alley, Unit 3",
  countryOptionLabel: "India",
  state: "Semnan",
  city: "Semnan",
  zipcode: "3513137131",
  mobile: "09123456789",
};

export function buildUniqueMailboxLocalPart(prefix = "saba.danaei"): string {
  return `${prefix}.${Date.now()}`;
}
