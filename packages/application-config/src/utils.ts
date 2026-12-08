import fs from 'node:fs';
import path from 'path';
import uniq from 'lodash/uniq.js';
import { CLOUD_IDENTIFIERS, MC_API_URLS } from './constants';

const mapCloudIdentifierToApiUrl = (
  key: (typeof CLOUD_IDENTIFIERS)[keyof typeof CLOUD_IDENTIFIERS]
): string => {
  switch (key) {
    case CLOUD_IDENTIFIERS.GCP_AU:
      return MC_API_URLS[CLOUD_IDENTIFIERS.GCP_AU];
    case CLOUD_IDENTIFIERS.GCP_EU:
      return MC_API_URLS[CLOUD_IDENTIFIERS.GCP_EU];
    case CLOUD_IDENTIFIERS.GCP_SA:
      return MC_API_URLS[CLOUD_IDENTIFIERS.GCP_SA];
    case CLOUD_IDENTIFIERS.GCP_US:
      return MC_API_URLS[CLOUD_IDENTIFIERS.GCP_US];
    case CLOUD_IDENTIFIERS.AWS_EU:
    case CLOUD_IDENTIFIERS.AWS_FRA:
      return MC_API_URLS[CLOUD_IDENTIFIERS.AWS_EU];
    case CLOUD_IDENTIFIERS.AWS_US:
    case CLOUD_IDENTIFIERS.AWS_OHIO:
      return MC_API_URLS[CLOUD_IDENTIFIERS.AWS_US];
    default:
      // We would probably never get to this point, as the JSON schema validation
      // kicks in before.
      throw new Error(
        `Unknown cloud identifier "${key}". Supported values: ${Object.values(
          CLOUD_IDENTIFIERS
        ).toString()}`
      );
  }
};

const getUniqueValues = (
  initialValues: string[] = [],
  additionalValues: string[] = []
): string[] => uniq([...initialValues, ...additionalValues]);

const nonProductionEnvironment = ['development', 'test'];
const getIsProd = (env: NodeJS.ProcessEnv): boolean =>
  // TL;DR: in case the `MC_APP_ENV` is defined, we consider that it's
  // a production environment unless it's one of `development` or `test`.
  // This allows to use for example the `staging` value, which from the
  // application perspective is still considered a production environment.
  env.MC_APP_ENV
    ? !nonProductionEnvironment.includes(env.MC_APP_ENV)
    : env.NODE_ENV === 'production';

const getOrThrow = <T>(fn: () => T, errorMessage: string): T => {
  try {
    return fn();
  } catch (error) {
    throw new Error(errorMessage);
  }
};

const parseJsonFile = <T>(filePath: string): T => {
  const normalizedPath = path.normalize(filePath);
  const resolvedPath = path.resolve(normalizedPath);
  const baseDir = path.resolve(process.cwd());

  if (!resolvedPath.startsWith(baseDir)) {
    throw new Error('Access denied: File path is outside of base directory');
  }

  let rawData;
  try {
    rawData = fs.readFileSync(resolvedPath, {
      encoding: 'utf8',
    });
  } catch (error) {
    // Ignore
  }
  return rawData ? JSON.parse(rawData) : ({} as T);
};

export {
  mapCloudIdentifierToApiUrl,
  getUniqueValues,
  getIsProd,
  getOrThrow,
  parseJsonFile,
};
