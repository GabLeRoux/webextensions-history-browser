require('datatables.net-bs');
require('datatables.net-bs/css/dataTables.bootstrap.css');
require('./ColReorderWithResize');

let jQuery = require('jquery');

let {render_title, render_url, render_date} = require('./render');

var browser = require("webextension-polyfill");

require('../css/main.css');

let maxResult = 5000;

let columns = [
    {title: "id"},
    {title: "Url"},
    {title: "Page title"},
    {title: "Last visit time"},
    {title: "Visit count"},
    {title: "Type count"}
];

function load_history(callback, query) {
    // Get all of the history
    if (typeof query === 'undefined') {
        query = {
            text: "",
            startTime: 0,
            // endTime: new Date(), // This fails on chrome for some reason
            maxResults: maxResult // todo: setting
        };
    }
    // https://developer.mozilla.org/en-US/Add-ons/WebExtensions/API/history/search
    browser.history.search(query).then(callback);
}

function build_table(historyItems) {
    var data = [];
    // https://developer.mozilla.org/en-US/Add-ons/WebExtensions/API/history/HistoryItem
    //
    //     id
    // string. Unique identifier for the item.
    //     url Optional
    // string. The URL of the page.
    //     title Optional
    // string. The title of the page.
    //     lastVisitTime Optional
    // number. The date and time the page was last loaded, represented in milliseconds since the epoch.
    //     visitCount Optional
    // number. The number of times the user has visited the page.
    //     typedCount Optional
    // number. The number of times the user has navigated to this page by typing in the address.
    //
    // todo: verify browser for typedCount compatibility
    for (let historyItem of historyItems) {
        data.push([
            historyItem.id || "",
            historyItem.url || "",
            historyItem.title || "",
            historyItem.lastVisitTime == null ? "" : new Date(historyItem.lastVisitTime),
            historyItem.visitCount || "",
            historyItem.typedCount || "",
        ])
    }
    jQuery('#history').dataTable({
        sDom: "Rlfrtip",
        destroy: true,
        data: data,
        columns: columns,
        pageLength: 50, // todo: setting
        columnDefs: [
            {render: render_url, targets: 1},
            {render: render_title, targets: 2},
            {render: render_date, targets: 3},
            {visible: false, targets: [0]}, // hides id column
            {visible: false, targets: [5]} // hides typedCount column
        ],
        order: [[3, "desc"]] // default ordering on last visit
    });
}

jQuery(document).ready(function () {
    load_history(build_table);
    jQuery('#refresh-list').click(function (e) {
        e.preventDefault();
        load_history(build_table);
    })
});
