let moment = require('moment');

// Refer to https://momentjs.com/ for available formats
// Empty string defaults to ISO8601 for display and search
let default_datetime_format = '';

// DataTables writes cells as HTML, and page titles and urls are controlled by the visited sites
function escape_html(text) {
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

// DataTables also asks for values to sort and search on, those must stay raw
function render_title(title, type) {
    return type === 'display' ? escape_html(title) : title;
}

// make url column clickable
function render_url(url, type) {
    if (type !== 'display') {
        return url;
    }
    let escaped = escape_html(url);
    return '<a class="break-all" href="' + escaped + '" target="_blank">' + escaped + '</a>';
}

function render_date(date, type) {
    if (!date) {
        return '';
    }
    if (type === 'sort' || type === 'type') {
        return date.getTime();
    }
    return moment(date).format(default_datetime_format);
}

module.exports = {render_title, render_url, render_date};
