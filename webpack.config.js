import path from "node:path";

// "npm run build" passes --mode production, which shrinks the files and leaves out the source map.
export default (env, { mode = "development" }) => ({
  mode,
  entry: "./src/index.html",
  output: {
    module: true,
    path: path.resolve(import.meta.dirname, "dist"),
    clean: true,
  },
  devtool: mode === "production" ? false : "eval-source-map",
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
});
