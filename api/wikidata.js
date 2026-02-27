// api/wikidata.js
// Uses wikibase:sitelinks as a direct stored property â€” no COUNT aggregation,
// no table joins. Orders of magnitude faster than the previous query.

export const config = { maxDuration: 55 };

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET');

  const { year } = req.query;
  const birthYear = parseInt(year);

  if (!birthYear || birthYear < 1900 || birthYear > 2010) {
    return res.status(400).json({ error: 'Invalid year' });
  }

  // Narrow window (Â±1 yr), direct sitelinks property (no JOIN/COUNT),
  // minimum threshold filters early. Should resolve in < 5 seconds.
  const sparql = `
    SELECT ?person ?personLabel ?birthYear ?deathYear ?sitelinks WHERE {
      ?person wdt:P31 wd:Q5 ;
              wdt:P569 ?bd ;
              wdt:P570 ?dd ;
              wikibase:sitelinks ?sitelinks .
      BIND(YEAR(?bd) AS ?birthYear)
      BIND(YEAR(?dd) AS ?deathYear)
      FILTER(?birthYear >= ${birthYear - 1} && ?birthYear <= ${birthYear + 1})
      FILTER(?deathYear < 2026)
      FILTER(?sitelinks >= 50)
      SERVICE wikibase:label { bd:serviceParam wikibase:language "en" . }
    }
    ORDER BY DESC(?sitelinks)
    LIMIT 6
  `;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 45000);

  try {
    const url = `https://query.wikidata.org/sparql?query=${encodeURIComponent(sparql)}&format=json`;
    const response = await fetch(url, {
      headers: {
        'Accept': 'application/sparql-results+json',
        'User-Agent': 'StillHereApp/1.0'
      },
      signal: controller.signal
    });
    clearTimeout(timer);

    if (!response.ok) throw new Error(`Wikidata HTTP ${response.status}`);

    const json = await response.json();
    const results = json.results.bindings
      .filter(b => b.personLabel?.value && !/^Q\d+$/.test(b.personLabel.value))
      .map(b => ({
        name:       b.personLabel.value,
        year:       parseInt(b.birthYear.value),
        died:       parseInt(b.deathYear.value),
        ageAtDeath: parseInt(b.deathYear.value) - parseInt(b.birthYear.value),
        sitelinks:  parseInt(b.sitelinks?.value || 0)
      }))
      .filter(p => p.ageAtDeath >= 0 && p.ageAtDeath < 130);

    res.status(200).json({ data: results });
  } catch (e) {
    clearTimeout(timer);
    const isTimeout = e.name === 'AbortError';
    res.status(isTimeout ? 504 : 500).json({
      error: isTimeout ? 'timeout' : 'fetch_error',
      message: e.message
    });
  }
}
