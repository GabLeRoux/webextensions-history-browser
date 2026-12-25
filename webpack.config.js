const path = require("path");
const fileSystem = require("fs");

const CopyWebpackPlugin = require('copy-webpack-plugin');

const env = require("./utils/env");
const {description, version} = require("./package.json");

// load the secrets
const alias = {};

const secretsPath = path.join(__dirname, ("secrets." + env.NODE_ENV + ".js"));

if (fileSystem.existsSync(secretsPath)) {
    alias["secrets"] = secretsPath;
}

const options = {
    mode: env.NODE_ENV,
    entry: {
        background: path.join(__dirname, "src", "js", "background.js"),
        history: path.join(__dirname, "src", "js", "history.js"),
    },
    output: {
        path: path.join(__dirname, "dist"),
        filename: "[name].bundle.js",
        // clean the dist folder
        clean: true
    },
    module: {
        rules: [
            {
                test: /\.css$/,
                use: ["style-loader", "css-loader"],
            }
        ]
    },
    resolve: {
        alias: alias
    },
    // everything is loaded from disk by the extension, so web page size hints do not apply
    performance: {hints: false},
    plugins: [
        new CopyWebpackPlugin({
            patterns: [
                {
                    from: "src/manifest.json",
                    transform: function (content) {
                        // generates the manifest file using the package.json informations
                        const manifest = Object.assign({}, JSON.parse(content.toString()), {description, version});
                        return JSON.stringify(manifest, null, 2);
                    }
                },
                "src/history.html",
                "src/favicon.ico",
                "src/css/slate-bootstrap.min.css",
                {from: "src/icons", to: "icons"},
            ]
        }),
    ]
};

if (env.NODE_ENV === "development") {
    // Manifest V3 forbids eval, so eval based source maps cannot be used
    options.devtool = "cheap-module-source-map";
}

module.exports = options;
