// -- Inferred types --
{
  let topAttraction: boolean | string = "Eiffel Tower";

  // Assign boolean to a string

  // Error: Type 'boolean' is not assignable to type 'string'.
  topAttraction = true;

  let averageTemperature = 22;

  let population: string | number = 42_000_000;

  // Assign string to a number
  // Error: Type 'string' is not assignable to type 'number'.
  population = "42 million";

  let inNorthernHemisphere: boolean | string = true;

  // Assign string to a boolean
  // Error: Type 'string' is not assignable to type 'boolean'.
  inNorthernHemisphere = "false";

  let favoriteCity: string | null = null;

  // Assign string to a null
  // Error: Type '"Hong Kong"' is not assignable to type 'null'.
  favoriteCity = "Hong Kong";
}

// -- Type declarations using type annotations --
{
  let topAttraction: string | boolean = "Eiffel Tower";

  // Assign boolean to a string
  // Type 'boolean' is not assignable to type 'string'.
  topAttraction = true;

  let population: number | string = 42_000_000;

  // Assign string to a number
  // Error: Type 'string' is not assignable to type 'number'.
  population = "42 million";

  let inNorthernHemisphere: boolean | string = true;

  // Assign string to a boolean
  // Error: Type 'string' is not assignable to type 'boolean'.
  inNorthernHemisphere = "false";

  let favoriteCity: null | string = null;

  // Assign string to a null
  // Error: Type '"Hong Kong"' is not assignable to type 'null'.
  favoriteCity = "Hong Kong";

  // Assign string to a number
  // Error: Type 'string' is not assignable to type 'number'.
  let averageTemperature: string = "22";
}

// -- Inferred literal types for constant variables --
{
  let utcOffset = 5;

  const country = "Bali";

  // Assign new value to a constant
  // Error: Cannot assign to 'country' because it is a constant.
  utcOffset = 6;
}

// -- Avoid using the `any` type --
{
  let language: string | number = "Mandarin";

  language = "Philippines";

  // JavaScript runtime error: `language.toUpperCase` is not a function
  // TODO: Check what the error is
  language.toUpperCase();
}

// -- Type aliases --
{
  type City = string | Boolean;

  let favoriteCity: City = "New York City";

  // Assign boolean to a string
  // Error: Type 'boolean' is not assignable to type 'City'.
  favoriteCity = false;
}
