const path = require('path');

module.exports = (env) => ({
  entry: path.resolve(process.cwd(), 'src/index.js'),
  output: {
    filename: 'micro-frontends-shared-utils.js',
    path: path.resolve(process.cwd(), 'dist'),
    libraryTarget: 'system',
    publicPath: '/',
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
  externals: ['redux', 'react-redux', '@reduxjs/toolkit'],
});
