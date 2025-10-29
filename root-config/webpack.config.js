const { CleanWebpackPlugin } = require('clean-webpack-plugin');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const ModuleFederationPlugin = require('webpack/lib/container/ModuleFederationPlugin');
const path = require('path');

const deps = require('./package.json').dependencies;

module.exports = (env) => ({
  entry: path.resolve(process.cwd(), 'src/bootstrap.js'),
  output: {
    filename: 'root-config.js',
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
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader'],
      },
    ],
  },
  devServer: {
    // Use a distinct port from the shell (9000) to avoid conflicts during development
    port: 9100,
    historyApiFallback: true,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, PATCH, OPTIONS',
      'Access-Control-Allow-Headers': 'X-Requested-With, content-type, Authorization',
    },
    hot: true,
  },
  plugins: [
    new CleanWebpackPlugin(),
    new ModuleFederationPlugin({
      name: 'root_config',
      // Align remote names with actual exposed container names.
      // The shared utilities remote is named `shared` (see shared/webpack.config.js),
      // so we map it here as `shared` instead of the previous incorrect `shared_utils`.
      remotes: {
        dashboard: 'dashboard@http://localhost:3001/remoteEntry.js',
        products: 'products@http://localhost:3002/remoteEntry.js',
        settings: 'settings@http://localhost:3003/remoteEntry.js',
        shared: 'shared@http://localhost:4000/remoteEntry.js',
      },
      shared: {
        'single-spa': { 
          singleton: true, 
          requiredVersion: deps['single-spa'],
        },
        'single-spa-layout': { 
          singleton: true, 
          requiredVersion: deps['single-spa-layout'],
        },
        react: { 
          singleton: true, 
          requiredVersion: deps.react,
        },
        'react-dom': { 
          singleton: true, 
          requiredVersion: deps['react-dom'],
        },
        redux: { 
          singleton: true, 
          requiredVersion: deps.redux,
        },
        'react-redux': { 
          singleton: true, 
          requiredVersion: deps['react-redux'],
        },
        '@reduxjs/toolkit': { 
          singleton: true, 
          requiredVersion: deps['@reduxjs/toolkit'],
        },
      },
    }),
    new HtmlWebpackPlugin({
      template: 'src/index.ejs',
      inject: false,
    }),
  ],
});
