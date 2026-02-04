import { ConfigService } from "@nestjs/config";

export const getRequiredEnv = (
  configService: ConfigService,
  key: string,
): string => {
  const value = configService.get<string>(key);

  if (!value) {
    throw new Error(`${key} is missing`);
  }

  return value;
};
