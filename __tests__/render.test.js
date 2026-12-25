const {render_title, render_url, render_date} = require('../src/js/render');

test('formats a visit time as ISO8601', () => {
  const date = new Date(2024, 1, 29, 13, 5, 9);
  expect(render_date(date)).toMatch(/^2024-02-29T13:05:09([+-]\d\d:\d\d|Z)$/);
});

test('leaves the cell empty when there is no visit time', () => {
  expect(render_date('')).toBe('');
});

test('escapes titles and urls coming from visited sites', () => {
  expect(render_title('<img src=x> & "co"', 'display')).toBe('&lt;img src=x&gt; &amp; &quot;co&quot;');
  expect(render_url('https://example.com/?a=1&b="><b>', 'display')).toBe(
    '<a class="break-all" href="https://example.com/?a=1&amp;b=&quot;&gt;&lt;b&gt;" target="_blank">' +
    'https://example.com/?a=1&amp;b=&quot;&gt;&lt;b&gt;</a>'
  );
});

test.each(['sort', 'filter', 'type'])('keeps raw values for %s', (type) => {
  expect(render_title('R&D "x"', type)).toBe('R&D "x"');
  expect(render_url('https://example.com/?a=1&b=2', type)).toBe('https://example.com/?a=1&b=2');
});
