let moment = require('moment');

// Refer to https://momentjs.com/ for available formats
// Empty string defaults to ISO8601 which is built to sort lexicographically
let default_datetime_format = '';

// DataTables writes cells as HTML, and page titles and urls are controlled by the visited sites
function escape_html(text) {
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

// make url column clickable
function render_url(url) {
    let escaped = escape_html(url);
    return '<a class="break-all" href="' + escaped + '" target="_blank">' + escaped + '</a>';
}

function render_date(date) {
    return date ? moment(date).format(default_datetime_format) : '';
}

module.exports = {escape_html, render_url, render_date};
