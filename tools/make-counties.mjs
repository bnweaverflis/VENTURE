// Builds src/config/counties.geo.json: the outlines of the counties we
// serve, used to shade the service area on the map. Uses US Census
// county boundaries from the `us-atlas` package.
// Only needed if you add or remove a county:   node tools/make-counties.mjs
import fs from 'node:fs';
import { feature } from 'topojson-client';

// Oklahoma county FIPS codes: Carter 40019, Johnston 40069, Love 40085, Marshall 40095, Murray 40099
const COUNTIES = { '40019': 'Carter', '40069': 'Johnston', '40085': 'Love', '40095': 'Marshall', '40099': 'Murray' };

const topo = JSON.parse(fs.readFileSync('node_modules/us-atlas/counties-10m.json', 'utf8'));
const all = feature(topo, topo.objects.counties);
const round = (c) => (Array.isArray(c[0]) ? c.map(round) : c.map((n) => Math.round(n * 1e4) / 1e4));
const features = all.features
  .filter((f) => COUNTIES[f.id])
  .map((f) => ({ type: 'Feature', properties: { name: COUNTIES[f.id] + ' County' }, geometry: { ...f.geometry, coordinates: round(f.geometry.coordinates) } }));

if (features.length !== Object.keys(COUNTIES).length) throw new Error('Did not find every county');
fs.writeFileSync('src/config/counties.geo.json', JSON.stringify({ type: 'FeatureCollection', features }));
console.log('Wrote src/config/counties.geo.json:', features.map((f) => f.properties.name).join(', '));
