const {render_title, render_url, render_date} = require('../src/js/render');

test.each(['display', 'filter'])('formats a visit time as ISO8601 for %s', (type) => {
  const date = new Date(2024, 1, 29, 13, 5, 9);
  expect(render_date(date, type)).toMatch(/^2024-02-29T13:05:09([+-]\d\d:\d\d|Z)$/);
});

test.each(['sort', 'type'])('uses the full visit timestamp for %s', (type) => {
  const earlier = new Date('2024-02-29T13:05:09.001Z');
  const later = new Date('2024-02-29T13:05:09.999Z');
  expect(render_date(earlier, 'display')).toBe(render_date(later, 'display'));
  expect(render_date(earlier, type)).toBe(earlier.getTime());
  expect(render_date(later, type)).toBe(later.getTime());
});

test('distinguishes the Unix epoch from a missing visit time', () => {
  expect(render_date(new Date(0), 'sort')).toBe(0);
});

test.each(['display', 'filter', 'sort', 'type'])('leaves missing visit times empty for %s', (type) => {
  expect(render_date('', type)).toBe('');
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
