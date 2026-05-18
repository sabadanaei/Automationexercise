/** @type {import("@cucumber/cucumber").IConfiguration } */
module.exports = {
  default: {
    requireModule: ["ts-node/register/transpile-only"],
    require: [
      "bdd/support/world.ts",
      "bdd/support/hooks.ts",
      "bdd/step-definitions/**/*.ts",
    ],
    paths: ["features/**/*.feature"],
    format: ["@cucumber/pretty-formatter"],
    publishQuiet: true,
  },
};
