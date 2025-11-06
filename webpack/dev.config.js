const { merge } = require('webpack-merge');
const commonConfig = require('./common.config');

module.exports = merge(commonConfig, {
  mode: 'development',
  devtool: 'inline-source-map',
  devServer: {
    host: '0.0.0.0',       // ensures it’s reachable outside Docker
    port: 3000,
    allowedHosts: 'all',
    proxy: [
      {
        context: ['/'],
        target: 'http://django:8000',
        changeOrigin: true,
      },
    ],
    client: {
      overlay: {
        errors: true,
        warnings: false,
        runtimeErrors: true,
      },
    },
    hot: false,             // disable HMR
    liveReload: true,       // enable reload-on-save
    watchFiles: ['webpack/js/**/*', 'webpack/css/**/*'],
  },
});
