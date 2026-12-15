import { describe, it, expect } from "vitest";
import { parseEnv, envSchema } from "./env.schema";

describe("parseEnv", () => {
  it("accepts a valid environment", () => {
    const env = parseEnv({ NODE_ENV: "production" } as NodeJS.ProcessEnv);
    expect(env.NODE_ENV).toBe("production");
  });

  it("defaults NODE_ENV to development when absent", () => {
    const env = parseEnv({} as NodeJS.ProcessEnv);
    expect(env.NODE_ENV).toBe("development");
  });

  it("throws a readable error on an invalid value", () => {
    expect(() =>
      parseEnv({ NODE_ENV: "staging" } as unknown as NodeJS.ProcessEnv),
    ).toThrow(/Invalid environment variables/);
  });

  it("ignores unknown extra variables", () => {
    const env = parseEnv({
      NODE_ENV: "test",
      SOME_FUTURE_KEY: "x",
    } as NodeJS.ProcessEnv);
    expect(env.NODE_ENV).toBe("test");
    expect(envSchema.safeParse({ NODE_ENV: "test" }).success).toBe(true);
  });
});
