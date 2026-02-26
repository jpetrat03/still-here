// api/wikidata.js
// This is the "middleman" function that runs on Vercel's servers.
// It fetches from Wikidata on behalf of the browser, bypassing the CORS restriction.

export default async function handler(req, res) {
  // Allow requests from the browser
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET');

  const { year } = req.query;
  const birthYear = parseInt(year);

  if (!birthYear || birthYear < 1900 || birthYear > 2010) {
    return res.status(400).json({ error: 'Invalid year' });
  }

  const sparql = `
    SELECT DISTINCT ?person ?personLabel ?birthYear ?deathYear (COUNT(?sl) AS ?sitelinks) WHERE {
      ?person wdt:P31 wd:Q5; wdt:P569 ?bd; wdt:P570 ?dd.
      BIND(YEAR(?bd) AS ?birthYear) BIND(YEAR(?dd) AS ?deathYear)
      FILTER(?birthYear >= ${birthYear - 3} && ?birthYear <= ${birthYear + 3})
      FILTER(?deathYear < 2026)
      ?sl schema:about ?person.
      SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
    }
    GROUP BY ?person ?personLabel ?birthYear ?deathYear
    HAVING(COUNT(?sl) > 8)
    ORDER BY DESC(?sitelinks) LIMIT 20
  `;

  const url = `https://query.wikidata.org/sparql?query=${encodeURIComponent(sparql)}&format=json`;

  try {
    const response = await fetch(url, {
      headers: {
        'Accept': 'application/sparql-results+json',
        'User-Agent': 'StillHereApp/1.0 (https://stillhere.vercel.app)'
      }
    });

    if (!response.ok) throw new Error(`Wikidata returned ${response.status}`);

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
      .filter(p => p.ageAtDeath >= 0 && p.ageAtDeath < 130)
      .slice(0, 6);

    res.status(200).json({ data: results });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
