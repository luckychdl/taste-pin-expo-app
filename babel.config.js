module.exports = function (api) {
  api.cache(true);

  return {
    presets: ["babel-preset-expo"],
    plugins: [
      [
        "module-resolver",
        {
          root: ["./"],
          alias: {
            "@": "./",   // 핵심 수정
          },
        },
      ],
      "react-native-reanimated/plugin",
    ],
  };
};