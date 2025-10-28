// karma.conf.cjs
module.exports = function (config) {
  config.set({
    frameworks: ["jasmine"],

    files: [
      //primero cargamos el setup
      { pattern: "setupTests.js", watched: false },

      //luego todos los tests
      { pattern: "src/**/*.test.js", watched: true }
    ],

    preprocessors: {
      "src/**/*.test.js": ["webpack"]
    },

    webpack: {
      mode: "development",
      module: {
        rules: [
          {
            test: /\.(js|jsx)$/,
            exclude: /node_modules/,
            use: {
              loader: "babel-loader",
              options: {
                presets: ["@babel/preset-env", "@babel/preset-react"]
              }
            }
          }
        ]
      },
      resolve: {
        extensions: [".js", ".jsx"]
      }
    },

    reporters: ["progress"],

    browsers: ["Firefox"],

    singleRun: true,
    concurrency: Infinity
  });
};








