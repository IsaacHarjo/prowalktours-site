const assert = require('node:assert/strict');
const load = require('./lib/load-typescript.cjs');
const { walkCandidatesFromFeed, durationFromWatchPage, isFullLengthWalk, PROWALK_CHANNEL_ID } = load('lib/youtube/latestWalk.ts');
const latestWalkFromFeed = (xml, now) => walkCandidatesFromFeed(xml, now)[0] ?? null;
// Exercise selection and network failures outside Next's request/cache runtime.
const nextCache = require('next/cache');
const originalCache = nextCache.unstable_cache;
let getNewestWalk, getRecentColmarWalks;
try {
  nextCache.unstable_cache = (fn, keys, options) => {
    assert.equal(options.revalidate, 900);
    return fn;
  };
  const server = load('lib/youtube/server.ts');
  getNewestWalk = (fallback, catalog, archive = []) => server.getNewestWalk(fallback, catalog, archive);
  getRecentColmarWalks = server.getRecentColmarWalks;
} finally { nextCache.unstable_cache = originalCache; }
const entry = (id, title, date, channel = PROWALK_CHANNEL_ID) => `<entry><yt:videoId>${id}</yt:videoId><yt:channelId>${channel}</yt:channelId><title>${title}</title><published>${date}</published><media:description>A walk &amp; a view.\n\nOther information</media:description></entry>`;
const old = entry('oldwalk0001', 'Old walking tour', '2025-01-01');
const newest = entry('newwalk0001', 'New walk &amp; sights', '2025-02-01');
const feed = `<feed>${newest}${old}${entry('shorts00001', 'Walking #shorts', '2025-03-01')}${entry('future00001', 'Future walk', '2099-01-01')}${entry('other000001', 'Other channel walk', '2025-03-01', 'other')}</feed>`;
assert.equal(latestWalkFromFeed(feed).youtubeUrl, 'https://www.youtube.com/watch?v=newwalk0001');
assert.equal(latestWalkFromFeed(feed).siteTitle, 'New walk & sights');
assert.equal(latestWalkFromFeed(feed).shortDescription, 'A walk & a view.');
assert.equal(latestWalkFromFeed(`<feed>${old}${newest}</feed>`).siteTitle, 'New walk & sights', 'Use publication dates, not XML order');
assert.equal(latestWalkFromFeed('<feed></feed>'), null);
assert.equal(latestWalkFromFeed(entry('bad', 'Walking tour', '2025-01-01')), null);
const riquewihr = entry('yWwK6emeRqY', 'Riquewihr, France Christmas Market | Inside the Shops, Cellars &amp; Courtyards | 4K 🎄', '2026-11-14T14:00:03Z');
const afterPublication = Date.parse('2026-11-14T15:00:00Z');
assert.equal(latestWalkFromFeed(`<feed>${newest}${riquewihr}</feed>`, afterPublication).youtubeUrl, 'https://www.youtube.com/watch?v=yWwK6emeRqY', 'Newest public video does not need walk in its title');
assert.equal(latestWalkFromFeed(entry('valid000001', 'Channel announcement', '2025-01-01')).siteTitle, 'Channel announcement');
for (const title of ['', '   ', 'Riquewihr #shorts', 'Riquewihr trailer', 'Riquewihr teaser']) {
  assert.equal(latestWalkFromFeed(entry('valid000001', title, '2025-01-01')), null);
}
assert.equal(latestWalkFromFeed(entry('valid000001', 'Walking tour', 'invalid')), null);
const playerPage = (id, duration, details = {}, status = 'OK') => `<script>var ytInitialPlayerResponse = ${JSON.stringify({
  playabilityStatus: { status },
  videoDetails: { videoId: id, channelId: PROWALK_CHANNEL_ID, lengthSeconds: String(duration), title: 'A "quoted" title with } and \\ escapes', ...details },
})};</script>`;
assert.equal(durationFromWatchPage(playerPage('newwalk0001', 6420), 'newwalk0001'), 6420);
for (const page of [
  '<html>Consent required</html>', 'var ytInitialPlayerResponse = {broken}',
  'var ytInitialPlayerResponse = {', playerPage('other000001', 6420),
  playerPage('newwalk0001', 6420, { channelId: 'other' }),
  playerPage('newwalk0001', 6420, {}, 'LOGIN_REQUIRED'),
  playerPage('newwalk0001', 6420, { isLive: true }),
  playerPage('newwalk0001', 6420, { isUpcoming: true }),
  playerPage('newwalk0001', 'unknown'),
]) assert.equal(durationFromWatchPage(page, 'newwalk0001'), null);
for (const duration of [0, 59, 60, 179, 180, NaN, Infinity]) assert.equal(isFullLengthWalk(duration), false);
assert.equal(isFullLengthWalk(181), true);

(async () => {
  const originalFetch = global.fetch;
  const fallback = { siteTitle: 'Curated walk', youtubeUrl: 'https://youtu.be/vZZaZuAQZtg', durationSeconds: 6420 };
  try {
    global.fetch = async (url, options) => {
      const id = new URL(url).searchParams.get('v');
      if (id) assert.equal(options.cache, 'no-store');
      else assert.equal(options.next.revalidate, 900);
      return { ok: true, text: async () => id ? playerPage(id, 6420) : feed };
    };
    assert.equal((await getNewestWalk(fallback)).siteTitle, 'New walk & sights');

    const strasbourg = entry('vZZaZuAQZtg', 'Strasbourg Christmas Market at Night', '2026-11-21');
    const recentFeed = `<feed>${entry('HkTYQYNNIpQ', 'France’s Best Christmas Market? 🎄 Strasbourg', '2026-11-23')}${entry('6yxdIuR4g9w', 'When you see a familiar face', '2026-11-22')}${strasbourg}${old}</feed>`;
    let mode = 'normal';
    let feedXml = recentFeed;
    const requests = [];
    global.fetch = async url => {
      requests.push(url);
      const id = new URL(url).searchParams.get('v');
      if (!id) return { ok: true, text: async () => feedXml };
      if (id === 'HkTYQYNNIpQ' && mode === 'offline') throw new Error('timeout');
      if (id === 'HkTYQYNNIpQ' && mode === 'http-error') return { ok: false };
      return { ok: true, text: async () => id === 'HkTYQYNNIpQ' && mode === 'unknown'
        ? '<html>Consent required</html>'
        : playerPage(id, ['HkTYQYNNIpQ', '6yxdIuR4g9w'].includes(id) ? 180 : 6420) };
    };
    for (mode of ['normal', 'offline', 'http-error', 'unknown']) {
      assert.equal((await getNewestWalk(fallback, [fallback])).youtubeUrl, 'https://www.youtube.com/watch?v=vZZaZuAQZtg', 'Skip unlabeled Shorts and unknown durations');
    }
    assert(!requests.some(url => url.includes('watch?v=vZZaZuAQZtg')), 'Reuse verified catalog duration');
    assert(!requests.some(url => url.includes('watch?v=oldwalk0001')), 'Do not fetch metadata for older walks once a catalog walk qualifies');
    feedXml = `<feed>${entry('colmar00001', 'Colmar Christmas Market', '2026-11-23')}${strasbourg}</feed>`;
    assert.equal((await getNewestWalk(fallback, [fallback])).youtubeUrl, 'https://www.youtube.com/watch?v=colmar00001', 'New full-length uploads work before catalog import');
    const savedColmar = [{ ...walkCandidatesFromFeed(feedXml)[0], durationSeconds: 7999 }];
    feedXml = `<feed>${strasbourg}</feed>`;
    assert.equal((await getNewestWalk(fallback, [fallback], savedColmar)).youtubeUrl, savedColmar[0].youtubeUrl, 'A stale feed cannot replace the newer archived public Colmar walk');
    global.fetch = async () => { throw Error('YouTube unavailable'); };
    assert.equal((await getNewestWalk(fallback, [fallback], savedColmar)).youtubeUrl, savedColmar[0].youtubeUrl, 'A feed outage retains the saved public walk');
    const nextUpload = entry('freiburg001', 'Freiburg Christmas Market', '2026-11-24');
    global.fetch = async url => ({ok: true, text: async () => new URL(url).searchParams.has('v') ? playerPage('freiburg001', 7000) : `<feed>${nextUpload}</feed>`});
    assert.equal((await getNewestWalk(fallback, [fallback], savedColmar)).youtubeUrl, 'https://www.youtube.com/watch?v=freiburg001', 'A newer verified upload still replaces saved Colmar');
    global.fetch = async url => ({ok: true, text: async () => new URL(url).searchParams.has('v') ? playerPage('freiburg001', 60) : `<feed>${nextUpload}</feed>`});
    assert.equal((await getNewestWalk(fallback, [fallback], savedColmar)).youtubeUrl, savedColmar[0].youtubeUrl, 'A newer Short cannot replace saved Colmar');
    feedXml = `<feed>${entry('colmar00001', 'Colmar Christmas Market', '2026-11-23')}${strasbourg}</feed>`;
    global.fetch = async url => ({ok: true, text: async () => new URL(url).searchParams.has('v') ? playerPage(new URL(url).searchParams.get('v'), 6420) : feedXml});
    const colmarUploads = await getRecentColmarWalks([fallback]);
    assert.deepEqual(colmarUploads.map(walk => walk.youtubeUrl), ['https://www.youtube.com/watch?v=colmar00001']);
    assert.equal(colmarUploads[0].durationSeconds, 6420);
    assert.equal(colmarUploads[0].publishedAt, '2026-11-23T00:00:00.000Z');
    feedXml = `<feed>${entry('colmar00001', 'Colmar Christmas Market', '2099-11-28')}${strasbourg}</feed>`;
    assert.equal((await getNewestWalk(fallback, [fallback])).youtubeUrl, 'https://www.youtube.com/watch?v=vZZaZuAQZtg', 'Future releases remain excluded');
    feedXml = `<feed>${entry('HkTYQYNNIpQ', 'Unlabeled Short', '2026-11-23')}</feed>`;
    global.fetch = async url => ({ok: true, text: async () => new URL(url).searchParams.has('v') ? playerPage('HkTYQYNNIpQ', 60) : feedXml});
    assert.equal(await getNewestWalk(fallback), fallback, 'Only Shorts uses the curated full-length fallback');
    global.fetch = async () => ({ ok: false });
    assert.equal(await getNewestWalk(fallback), fallback);
    global.fetch = async () => { throw new Error('offline'); };
    assert.equal(await getNewestWalk(fallback), fallback);
    assert.deepEqual(await getRecentColmarWalks(), [], 'Feed failure leaves catalog and saved Colmar uploads available');
    global.fetch = async () => ({ ok: true, text: async () => '<feed></feed>' });
    assert.equal(await getNewestWalk(fallback), fallback);
    assert.equal(await getNewestWalk({ ...fallback, durationSeconds: 180 }), undefined, 'Never use a Short as fallback');
    const { validatePublicUploads } = load('lib/youtube/publicUploads.ts');
    const savedCopenhagen = validatePublicUploads(require('../data/youtube/public-uploads.json'));
    const copenhagen = savedCopenhagen.find(walk => walk.youtubeUrl.endsWith('hxNiSmiEgDI'));
    assert(copenhagen);
    const releases = [...savedColmar, ...savedCopenhagen];
    global.fetch = async () => { throw Error('YouTube unavailable'); };
    assert.equal((await getNewestWalk(fallback, [], releases)).youtubeUrl, copenhagen.youtubeUrl, 'Copenhagen survives a feed outage');
    global.fetch = async () => ({ ok: true, text: async () => `<feed>${strasbourg}</feed>` });
    assert.equal((await getNewestWalk(fallback, [], releases)).youtubeUrl, copenhagen.youtubeUrl, 'Copenhagen survives a stale feed');
    global.fetch = async url => ({ ok: true, text: async () => new URL(url).searchParams.has('v')
      ? playerPage('nextwalk001', 7000)
      : `<feed>${entry('nextwalk001', 'My next walk', new Date().toISOString())}</feed>` });
    assert.equal((await getNewestWalk(fallback, [], releases)).youtubeUrl, 'https://www.youtube.com/watch?v=nextwalk001', 'A newer full-length upload replaces Copenhagen');
    for (const changed of [{ durationSeconds: 180 }, { publishedAt: '2099-01-01' }, { youtubeUrl: 'invalid' }, { siteTitle: 'Copenhagen #shorts' }]) {
      assert.throws(() => validatePublicUploads([{ ...copenhagen, ...changed }]));
    }
    assert.throws(() => validatePublicUploads([copenhagen, copenhagen]));
  } finally { global.fetch = originalFetch; }
  console.log('Newest-walk selection, public-channel scope, refresh and fallback checks passed.');
})().catch(error => { console.error(error); process.exitCode = 1; });
