import "server-only";

const dummyJsonApiBaseUrl = process.env.DUMMYJSON_API_BASE_URL;
const countriesGraphqlApiUrl = process.env.COUNTRIES_GRAPHQL_API_URL;

if (!dummyJsonApiBaseUrl) {
  throw new Error("Missing DUMMYJSON_API_BASE_URL in .env.local");
}

if (!countriesGraphqlApiUrl) {
  throw new Error("Missing COUNTRIES_GRAPHQL_API_URL in .env.local");
}

export const DUMMYJSON_API_BASE_URL = dummyJsonApiBaseUrl;
export const COUNTRIES_GRAPHQL_API_URL = countriesGraphqlApiUrl;