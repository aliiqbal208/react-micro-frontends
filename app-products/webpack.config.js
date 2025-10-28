const path = require('path');

module.exports = (env) => ({
  entry: path.resolve(process.cwd(), 'src/index.js'),
  output: {
    filename: 'micro-frontends-products.js',
    path: path.resolve(process.cwd(), 'dist'),
    libraryTarget: 'system',
    publicPath: '/',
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
  },
  externals: ['react', 'react-dom', 'single-spa', 'react-redux', '@micro-frontends/shared-utils'],
});
