import { setWorldConstructor, World, type IWorldOptions } from "@cucumber/cucumber";
import type { BrowserContext, Page } from "@playwright/test";

export class CustomWorld extends World {
  context!: BrowserContext;
  page!: Page;

  /** Populated during multi-step signup BDD scenarios for login verification steps. */
  signupEmail?: string;
  signupPassword?: string;

  /** Optional env-driven inputs for scenarios that simulate removed accounts */
  deletedLoginEmail?: string;
  deletedLoginPassword?: string;

  constructor(options: IWorldOptions) {
    super(options);
  }
}

setWorldConstructor(CustomWorld);
