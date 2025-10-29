const path = require('path');
const ModuleFederationPlugin = require('webpack/lib/container/ModuleFederationPlugin');

const deps = require('./package.json').dependencies;

module.exports = (env) => ({
  entry: path.resolve(process.cwd(), 'src/index.js'),
  output: {
    filename: 'micro-frontends-products.js',
    path: path.resolve(process.cwd(), 'dist'),
    publicPath: 'auto',
  },
  mode: env && env.production ? 'production' : 'development',
  devtool: env && env.production ? 'source-map' : 'eval-source-map',
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
        },
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader'],
      },
    ],
  },
  resolve: {
    extensions: ['.js', '.jsx'],
  },
  devServer: {
    port: 3002,
    headers: {
      'Access-Control-Allow-Origin': '*',
    },
    hot: true,
    historyApiFallback: true,
  },
  plugins: [
    new ModuleFederationPlugin({
      name: 'products',
      filename: 'remoteEntry.js',
      exposes: {
        './App': './src/index.js',
      },
      remotes: {
        shared: 'shared@http://localhost:4000/remoteEntry.js',
      },
      shared: {
        react: { singleton: true, requiredVersion: deps.react },
        'react-dom': { singleton: true, requiredVersion: deps['react-dom'] },
        'single-spa': { singleton: true, requiredVersion: deps['single-spa'] },
        'single-spa-react': { singleton: true, requiredVersion: deps['single-spa-react'] },
        'react-redux': { singleton: true, requiredVersion: deps['react-redux'] },
        redux: { singleton: true },
        '@reduxjs/toolkit': { singleton: true },
      },
    }),
  ],
});
