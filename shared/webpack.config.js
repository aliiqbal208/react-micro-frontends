const path = require('path');
const ModuleFederationPlugin = require('webpack/lib/container/ModuleFederationPlugin');

const deps = require('./package.json').dependencies;

module.exports = (env) => ({
  entry: path.resolve(process.cwd(), 'src/index.js'),
  output: {
    filename: 'micro-frontends-shared.js',
    path: path.resolve(process.cwd(), 'dist'),
    publicPath: 'auto',
  },
  mode: env && env.production ? 'production' : 'development',
  devtool: env && env.production ? 'source-map' : 'eval-source-map',
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
        },
      },
    ],
  },
  devServer: {
    port: 4000,
    headers: {
      'Access-Control-Allow-Origin': '*',
    },
    hot: true,
  },
  plugins: [
    new ModuleFederationPlugin({
      name: 'shared',
      filename: 'remoteEntry.js',
      exposes: {
        './store': './src/redux/store.js',
        './slices': './src/redux/slices/index.js',
        './slices/cartSlice.js': './src/redux/slices/cartSlice.js',
        './slices/themeSlice.js': './src/redux/slices/themeSlice.js',
        './slices/userSlice.js': './src/redux/slices/userSlice.js',
        './hooks': './src/redux/hooks.js',
        './utils': './src/utils.js',
      },
      shared: {
        react: { singleton: true, requiredVersion: deps.react },
        'react-dom': { singleton: true, requiredVersion: deps['react-dom'] },
        redux: { singleton: true, requiredVersion: deps.redux },
        'react-redux': { singleton: true, requiredVersion: deps['react-redux'] },
        '@reduxjs/toolkit': { singleton: true, requiredVersion: deps['@reduxjs/toolkit'] },
      },
    }),
  ],
});
