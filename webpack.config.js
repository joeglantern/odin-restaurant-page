import path from "node:path";

export default {
  mode: "development",
  entry: "./src/index.html",
  output: {
    module: true,
    path: path.resolve(import.meta.dirname, "dist"),
    clean: true,
  },
  devtool: "eval-source-map",
  devServer: {
    host: "127.0.0.1",
    watchFiles: ["./src/index.html"],
  },
  module: {
    rules: [
      {
        test: /\.svg$/i,
        type: "asset/resource",
      },
    ],
  },
};
