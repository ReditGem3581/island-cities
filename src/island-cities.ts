/**
 * NOTE: Matching Hawaiian words inside place names can be tricky.
 * - Many Hawaiian words appear as substrings inside longer words or hyphenated names.
 * - Transliteration and spacing vary (e.g., "Wailuku" vs "Waihee - Waiehu").
 * - Case-insensitive substring matching is used here which can produce false positives
 *   when the sequence of letters appears coincidentally in non-Hawaiian words.
 */

import { City, cities } from './citiesf25.js';

// The professor-specified search word for this module
const SEARCH_WORD = 'kai';

/**
 * Returns an object mapping island names to the total population for cities
 * whose name includes the search word (case-insensitive). Cities without an
 * island property are grouped under the "Unknown" key.
 *
 * Constraints: No explicit loops; uses array methods (filter/reduce).
 */
export function populationCitiesKai(input: City[]): Record<string, number> {
  if (!Array.isArray(input) || input.length === 0) return {};

  // Filter cities whose name contains the search word (case-insensitive)
  const matched = input.filter((c) =>
    c.name.toLowerCase().includes(SEARCH_WORD.toLowerCase())
  );

  // Reduce matched cities into an object keyed by island with summed populations
  return matched.reduce<Record<string, number>>((acc, city) => {
    const island = city.island ? city.island : 'Unknown';
    acc[island] = (acc[island] || 0) + city.population;
    return acc;
  }, {});
}

/**
 * Returns true if any city in the array contains the search word in its name.
 * Reuses populationCitiesWai to avoid duplicating search logic (DRY).
 */
export function hasKai(input: City[]): boolean {
  const populationsByIsland = populationCitiesKai(input);
  // If the result object has any keys, at least one matching city exists
  return Object.keys(populationsByIsland).length > 0;
}

// --- Test cases ---
// These will run in the browser console when index.html loads the compiled JS.
function runTests(): void {
  console.log('Test: populationCitiesKai with full dataset (expect object)');
  console.log(populationCitiesKai(cities));

  console.log('\nTest: total population of matched cities containing "kai" (expect numeric total)');
  const total = Object.values(populationCitiesKai(cities)).reduce(
    (sum: number, population: number) => sum + population,
    0
  );
  console.log(total);

  console.log('\nTest: populationCitiesKai on first 10 entries (module example expects specific behavior)');
  console.log(populationCitiesKai(cities.slice(0, 10)));

  console.log('\nTest: populationCitiesKai on first 5 entries (expect empty object if none contain "kai")');
  console.log(populationCitiesKai(cities.slice(0, 5)));

  console.log('\nTest: hasKai on full dataset (expect true if any city contains "kai")');
  console.log(hasKai(cities));

  console.log('\nTest: hasKai on Lanai-only dataset (expect false if Lanai has no "kai")');
  console.log(hasKai(cities.filter((c) => c.island === 'Lanai')));

  console.log('\nEdge case: empty array (expect false and empty object)');
  console.log('hasKai([]) =>', hasKai([]));
  console.log('populationCitiesKai([]) =>', populationCitiesKai([]));

  console.log('\nEdge case: city without island property (should be grouped under Unknown)');
  const sample: City[] = [{ name: 'Kai-Example', population: 1234 }];
  console.log(populationCitiesKai(sample));

  // --- Explicit list and count check for professor expectation ---
  // List all matching city names (case-insensitive) and warn if count != 7
  const matches = cities
    .filter((c) => c.name.toLowerCase().includes(SEARCH_WORD))
    .map((c) => ({ name: c.name, population: c.population, island: c.island ?? 'Unknown' }));

  console.log('\nMatching cities containing "' + SEARCH_WORD + '":', matches);
  console.log('Count of matching cities:', matches.length);
  if (matches.length !== 7) {
    console.warn(`Professor expected 7 matches for "${SEARCH_WORD}" but found ${matches.length}. This is likely a dataset mismatch.`);
  }
}

// Run tests when module is executed in browser
runTests();
