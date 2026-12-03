/**
 * Client minimal de l'API Offres d'emploi v2 de France Travail (francetravail.io).
 *
 * Authentification OAuth2 « client credentials » : FRANCE_TRAVAIL_CLIENT_ID et
 * FRANCE_TRAVAIL_CLIENT_SECRET, lus dans l'environnement (secrets GitHub Actions).
 * Le jeton n'est jamais affiché.
 *
 * Usage direct : `node scripts/france-travail.mjs --test` obtient un jeton et affiche le nombre
 * d'offres pour quelques mots-clés, sans écrire de fichier ni afficher d'offre individuelle.
 */
const TOKEN_URL = 'https://entreprise.francetravail.fr/connexion/oauth2/access_token?realm=%2Fpartenaire';
const API = 'https://api.francetravail.io/partenaire/offresdemploi/v2';
const SCOPE = 'api_offresdemploiv2 o2dsoffre';
const UA = 'datascience.fr-observatoire (+https://datascience.fr)';

/** Diagnostic sans fuite : forme des identifiants, jamais leur valeur. */
function forme(nom, v) {
  const brut = process.env[nom] ?? '';
  const notes = [];
  if (!brut) notes.push('absent');
  if (brut !== brut.trim()) notes.push('espaces ou retour à la ligne en bord');
  if (/\s/.test(brut.trim())) notes.push('espace à l’intérieur');
  if (/^["']|["']$/.test(brut.trim())) notes.push('guillemets');
  return `${nom} : ${brut.trim().length} caractères${v ? `, commence par ${v}` : ''}${notes.length ? ` (${notes.join(', ')})` : ''}`;
}

export async function jeton(scope = SCOPE) {
  const id = (process.env.FRANCE_TRAVAIL_CLIENT_ID ?? '').trim().replace(/^["']|["']$/g, '');
  const secret = (process.env.FRANCE_TRAVAIL_CLIENT_SECRET ?? '').trim().replace(/^["']|["']$/g, '');
  if (!id || !secret) throw new Error('FRANCE_TRAVAIL_CLIENT_ID et FRANCE_TRAVAIL_CLIENT_SECRET sont requis.');
  const essais = [
    ['identifiants dans le corps', { 'Content-Type': 'application/x-www-form-urlencoded' },
      new URLSearchParams({ grant_type: 'client_credentials', client_id: id, client_secret: secret, scope })],
    ['authentification HTTP Basic', { 'Content-Type': 'application/x-www-form-urlencoded',
      Authorization: `Basic ${Buffer.from(`${encodeURIComponent(id)}:${encodeURIComponent(secret)}`).toString('base64')}` },
      new URLSearchParams({ grant_type: 'client_credentials', scope })],
  ];
  const echecs = [];
  for (const [mode, headers, body] of essais) {
    const res = await fetch(TOKEN_URL, { method: 'POST', headers: { ...headers, 'User-Agent': UA }, body });
    const texte = await res.text();
    if (res.ok) {
      const { access_token, scope } = JSON.parse(texte);
      return { token: access_token, scope, mode };
    }
    // Le corps d'erreur OAuth ne contient pas le secret ; on n'en garde que le code et la description.
    let code = '', desc = '';
    try { ({ error: code = '', error_description: desc = '' } = JSON.parse(texte)); } catch {}
    echecs.push(`${mode} : HTTP ${res.status} ${code}${desc ? ` (${desc})` : ''}`);
  }
  throw new Error(`Jeton refusé.\n  ${echecs.join('\n  ')}\n  ${forme('FRANCE_TRAVAIL_CLIENT_ID', id.slice(0, 4))}\n  ${forme('FRANCE_TRAVAIL_CLIENT_SECRET')}`);
}

/** Recherche d'offres. Renvoie { total, offres }, total lu dans l'en-tête Content-Range. */
export async function recherche(token, params, { tentatives = 4 } = {}) {
  const url = `${API}/offres/search?${new URLSearchParams(params)}`;
  for (let i = 0; ; i++) {
    const res = await fetch(url, { headers: { Authorization: `Bearer ${token}`, Accept: 'application/json', 'User-Agent': UA } });
    if (res.status === 204) return { total: 0, offres: [] };
    if (res.status === 429 && i < tentatives) { await new Promise((r) => setTimeout(r, 1500 * (i + 1))); continue; }
    if (res.status !== 200 && res.status !== 206) throw new Error(`Recherche refusée : HTTP ${res.status}`);
    const plage = res.headers.get('content-range') ?? '';
    const total = Number(plage.split('/')[1] ?? NaN);
    const { resultats = [] } = await res.json();
    return { total, offres: resultats };
  }
}

if (process.argv.includes('--test')) {
  const { token, scope, mode } = await jeton();
  console.log(`Jeton obtenu par ${mode} (portée accordée : ${scope}).`);
  for (const motsCles of ['data scientist', 'data analyst', 'data engineer', 'machine learning']) {
    const { total } = await recherche(token, { motsCles, range: '0-0' });
    console.log(`  « ${motsCles} » : ${total} offres en cours`);
    await new Promise((r) => setTimeout(r, 400));
  }
  console.log('Accès à l’API Offres d’emploi v2 vérifié.');
}

if (process.argv.includes('--portees')) {
  // Diagnostic : quelles API l'application peut-elle ouvrir ? Aucun jeton n'est affiché.
  const id = (process.env.FRANCE_TRAVAIL_CLIENT_ID ?? '').trim();
  const portees = {
    'Offres d’emploi v2': SCOPE,
    'Offres d’emploi v2 (avec portée application)': `application_${id} ${SCOPE}`,
    'ROME 4.0 – Métiers': 'api_rome-metiersv1 nomenclatureRome',
    'Marché du travail': 'api_stats-offres-demandes-emploiv1 offresetdemandesemploi',
    'La Bonne Boîte v2': 'api_labonneboitev2 search office',
  };
  for (const [nom, scope] of Object.entries(portees)) {
    try {
      const r = await jeton(scope);
      console.log(`  OK      ${nom} (portée accordée : ${r.scope.replace(id, 'PAR_…')})`);
    } catch (e) {
      console.log(`  REFUSÉ  ${nom} : ${e.message.split('\n')[1]?.trim()}`);
    }
  }
}

if (process.argv.includes('--sonde')) {
  // Sonde des API ROME 4.0 et Marché du travail : codes métiers data, puis forme des réponses
  // statistiques. N'affiche que des codes, libellés et agrégats, jamais de jeton.
  const BASE = 'https://api.francetravail.io/partenaire';
  const { token: tRome } = await jeton('api_rome-metiersv1 nomenclatureRome');
  const { token: tMdt } = await jeton('api_stats-offres-demandes-emploiv1 offresetdemandesemploi');
  const appel = async (t, methode, chemin, corps) => {
    const res = await fetch(`${BASE}${chemin}`, {
      method: methode,
      headers: { Authorization: `Bearer ${t}`, Accept: 'application/json', 'User-Agent': UA, ...(corps ? { 'Content-Type': 'application/json' } : {}) },
      body: corps ? JSON.stringify(corps) : undefined,
    });
    const texte = await res.text();
    let json = null; try { json = JSON.parse(texte); } catch {}
    return { status: res.status, json, texte };
  };

  console.log('== ROME 4.0 : métiers de la data');
  for (const chemin of ['/rome-metiers/v1/metiers/metier?champs=code,libelle', '/rome-metiers/v1/metiers/metier']) {
    const r = await appel(tRome, 'GET', chemin);
    console.log(`GET ${chemin} → ${r.status}${Array.isArray(r.json) ? ` (${r.json.length} métiers)` : ''}`);
    if (Array.isArray(r.json)) {
      const motif = /donn[ée]e|data|statisti|intelligence artificielle|machine learning|d[ée]cisionnel|big data|bases? de donn/i;
      for (const m of r.json.filter((m) => motif.test(m.libelle ?? ''))) console.log(`  ${m.code}  ${m.libelle}`);
      break;
    } else console.log('  ', r.texte.slice(0, 300));
  }

  console.log('== Marché du travail : nomenclatures par type');
  const nom = await appel(tMdt, 'GET', '/stats-offres-demandes-emploi/v1/referentiel/nomenclatures');
  const parType = {};
  for (const n of nom.json?.nomenclatures ?? []) (parType[n.codeTypeNomenclature] ??= []).push(n.codeNomenclature);
  for (const [t, codes] of Object.entries(parType)) console.log(`  ${t} : ${codes.slice(0, 12).join(', ')}${codes.length > 12 ? ' …' : ''}`);
  const typesTerr = {};
  // Les territoires sont nombreux : on ne garde que les types, et quelques régions.
  const ter = await appel(tMdt, 'GET', '/stats-offres-demandes-emploi/v1/referentiel/territoires');
  for (const t of ter.json?.territoires ?? []) typesTerr[t.codeTypeTerritoire] = (typesTerr[t.codeTypeTerritoire] ?? 0) + 1;
  console.log('  types de territoire :', JSON.stringify(typesTerr));
  console.log('  régions :', (ter.json?.territoires ?? []).filter((t) => t.codeTypeTerritoire === 'REG').map((t) => `${t.codeTerritoire} ${t.libelleTerritoire}`).join(' | '));

  console.log('== Marché du travail : indicateurs pour M1405 (data scientist), France');
  const base = { codeTypeTerritoire: 'NAT', codeTerritoire: 'FR', codeTypeActivite: 'ROME', codeActivite: 'M1405', codeTypePeriode: 'TRIMESTRE' };
  const candidats = [
    ['stat-offres', ['ORIGINEOFF', 'TYPECTR', 'NATCTR']],
    ['stat-embauches', ['CATCANDxDUREEEMP', 'DUREEEMP']],
    ['stat-perspective-employeur', Object.keys(parType).filter((t) => /TENS|PERSP|DIFF|INTENS/.test(t))],
    ['stat-dynamique-emploi', Object.keys(parType).filter((t) => /DYN/.test(t))],
    ['salaire-rome', Object.keys(parType).filter((t) => /SAL|AGE/.test(t))],
    ['stat-salaires', Object.keys(parType).filter((t) => /SAL|AGE/.test(t))],
  ];
  for (const [ind, noms] of candidats) {
    for (const n of noms.length ? noms : ['(aucune)']) {
      const r = await appel(tMdt, 'POST', `/stats-offres-demandes-emploi/v1/indicateur/${ind}`, n === '(aucune)' ? base : { ...base, codeTypeNomenclature: n });
      const v = r.json?.listeValeursParPeriode;
      const res = Array.isArray(v)
        ? `${v.length} lignes ; ${v.slice(0, 4).map((x) => `${x.codePeriode} ${x.codeNomenclature}=${x.valeurPrincipaleNombre ?? x.valeurPrincipaleMontant ?? x.valeurPrincipaleTaux ?? '?'}`).join(' | ')} ; clés : ${Object.keys(v[0] ?? {}).join(',')}`
        : (r.json?.message ?? r.texte).toString().replace(/.*message = /, '').slice(0, 160);
      console.log(`  ${ind} / ${n} → ${r.status} ${res}`);
      await new Promise((res) => setTimeout(res, 250));
      if (Array.isArray(v)) break;
    }
  }
}

if (process.argv.includes('--sonde2')) {
  // Sonde des indicateurs de tension et de salaire : échelles, types d'activité, référentiels.
  const BASE = 'https://api.francetravail.io/partenaire/stats-offres-demandes-emploi/v1';
  const { token } = await jeton('api_stats-offres-demandes-emploiv1 offresetdemandesemploi');
  const appel = async (m, chemin, corps) => {
    const res = await fetch(`${BASE}${chemin}`, { method: m, headers: { Authorization: `Bearer ${token}`, Accept: 'application/json', 'User-Agent': UA, ...(corps ? { 'Content-Type': 'application/json' } : {}) }, body: corps ? JSON.stringify(corps) : undefined });
    const t = await res.text(); let j = null; try { j = JSON.parse(t); } catch {}
    return { status: res.status, j, t };
  };
  const court = (r) => (r.j ? JSON.stringify(r.j, (k, v) => (Array.isArray(v) && v.length > 2 ? [...v.slice(0, 2), `… ${v.length}`] : v)) : r.t).replace(/.*message = /, '').slice(0, 600);
  console.log('== référentiels');
  for (const c of ['/referentiel/indicateurs', '/referentiel/activites', '/referentiel/typesActivite', '/referentiel/periodes', '/referentiel/caracteristiques']) {
    const r = await appel('GET', c); console.log(`GET ${c} → ${r.status} ${court(r)}`); await new Promise((x) => setTimeout(x, 200));
  }
  console.log('== tension et salaires, M1811 data engineer');
  const terr = [['NAT', 'FR'], ['REG', '11'], ['DEP', '75']];
  const essais = [
    ['stat-perspective-employeur', 'TYPE_TENSION'], ['stat-perspective-employeur', 'PERSPRECRUT'],
    ['stat-tension', 'TYPE_TENSION'], ['stat-perspective', 'PERSPRECRUT'],
    ['stat-salaires-rome', 'TYPESALAIRE'], ['salaires', 'TYPESALAIRE'], ['stat-salaire', 'TYPESALAIRE'],
    ['stat-dynamique-emploi', 'DYNEMP'],
  ];
  for (const [ind, nom] of essais) {
    for (const [tt, tc] of terr) {
      for (const ta of ['ROME', 'FAP', 'NAF']) {
        const r = await appel('POST', `/indicateur/${ind}`, { codeTypeTerritoire: tt, codeTerritoire: tc, codeTypeActivite: ta, codeActivite: ta === 'ROME' ? 'M1811' : ta === 'FAP' ? 'M2Z' : '62', codeTypePeriode: 'ANNEE', codeTypeNomenclature: nom });
        const r2 = r.status === 200 ? r : await appel('POST', `/indicateur/${ind}`, { codeTypeTerritoire: tt, codeTerritoire: tc, codeTypeActivite: ta, codeActivite: ta === 'ROME' ? 'M1811' : ta === 'FAP' ? 'M2Z' : '62', codeTypePeriode: 'TRIMESTRE', codeTypeNomenclature: nom });
        console.log(`  ${ind}/${nom} ${tt}:${tc} ${ta} → ${r.status}/${r2.status} ${r2.status === 200 ? court(r2) : court(r2).slice(0, 120)}`);
        await new Promise((x) => setTimeout(x, 150));
        if (r.status === 404 || r2.status === 404) break;
      }
    }
  }
}
