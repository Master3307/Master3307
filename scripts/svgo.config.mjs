export default {
  multipass: true,

  plugins: [
    {
      name: "preset-default",
      params: {
        overrides: {
          cleanupIds: false,
          removeDesc: false,
          // Inline styles would override the reduced-motion media queries.
          inlineStyles: false,
          // SVGO drops pathLength from circles, which breaks line drawing.
          removeUnknownsAndDefaults: { unknownAttrs: false },
        },
      },
    },
  ],
};
