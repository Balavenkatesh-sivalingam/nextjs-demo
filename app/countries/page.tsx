import { COUNTRIES_GRAPHQL_API_URL } from "@/lib/api-config";

type Country = {
  code: string;
  name: string;
  capital: string | null;
  emoji: string;
  currency: string | null;
  continent: {
    name: string;
  };
  languages: {
    name: string;
  }[];
};

type CountriesData = {
  countries: Country[];
};

type GraphQLResponse<T> = {
  data?: T;
  errors?: { message: string }[];
};

const countriesQuery = `
  query GetSampleCountries {
    countries(filter: { code: { in: ["IN", "JP", "SG", "AE", "KR", "TH"] } }) {
      code
      name
      capital
      emoji
      currency
      continent {
        name
      }
      languages {
        name
      }
    }
  }
`;

async function getCountries(): Promise<Country[]> {
 const response = await fetch(COUNTRIES_GRAPHQL_API_URL, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    query: countriesQuery,
  }),
});

  if (!response.ok) {
    throw new Error("Failed to fetch GraphQL countries data");
  }

  const result: GraphQLResponse<CountriesData> = await response.json();

  if (result.errors?.length) {
    throw new Error(result.errors[0].message);
  }

  return result.data?.countries ?? [];
}

export default async function CountriesPage() {
  const countries = await getCountries();

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <div className="mb-8 space-y-3">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-400">
          GraphQL Demo
        </p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Countries Explorer
        </h1>
        <p className="max-w-3xl text-slate-300">
          This page sends a GraphQL query and asks for only the country fields
          we want to render in the UI.
        </p>
      </div>

      <div className="mb-8 rounded-2xl border border-slate-800 bg-slate-900 p-5">
        <h2 className="text-lg font-semibold text-white">
          Why this feels different from REST
        </h2>
        <p className="mt-3 text-sm leading-6 text-slate-300">
          Instead of calling different resource URLs, we send one query to a
          GraphQL endpoint and choose the exact fields we need like name,
          capital, continent, and languages.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {countries.map((country) => (
          <article
            key={country.code}
            className="rounded-2xl border border-slate-800 bg-slate-900 p-5"
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="text-3xl">{country.emoji}</span>
              <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
                {country.code}
              </span>
            </div>

            <h2 className="text-lg font-semibold text-white">{country.name}</h2>

            <div className="mt-4 space-y-2 text-sm text-slate-300">
              <p>
                <span className="text-slate-400">Capital:</span>{" "}
                {country.capital ?? "N/A"}
              </p>
              <p>
                <span className="text-slate-400">Continent:</span>{" "}
                {country.continent.name}
              </p>
              <p>
                <span className="text-slate-400">Currency:</span>{" "}
                {country.currency ?? "N/A"}
              </p>
              <p>
                <span className="text-slate-400">Languages:</span>{" "}
                {country.languages.map((language) => language.name).join(", ") ||
                  "N/A"}
              </p>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}