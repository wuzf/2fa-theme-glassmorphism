export const theme = {
  themeApiVersion: 2,
  kind: "app",
  sdkApiVersion: 1,
  id: "glassmorphism-for-2fa",
  name: "Glassmorphism（玻璃拟态）",
  version: "1.0.0",
  author: "2FA Theme Contributors",
  description:
    "玻璃拟态 2FA 主题：浮动搜索胶囊、半透明账户名册与悬浮 Dock，支持三种配色、深色模式和实色表面。",
  entry: "src/theme.js",
  preview: "preview.webp",
  styles: [
    "src/styles/tokens.css",
    "src/styles/components.css",
    "src/styles/application.css",
    "src/styles/layout.css",
  ],
  capabilities: ["accounts", "host-flows", "preferences"],
  settings: [
    {
      key: "palette",
      type: "select",
      label: "玻璃配色 / Palette",
      default: "lagoon",
      options: [
        { value: "lagoon", label: "冰蓝薄荷 / Lagoon" },
        { value: "lavender", label: "雾紫 / Lavender" },
        { value: "rose", label: "柔粉 / Rose" },
      ],
    },
    {
      key: "transparency",
      type: "select",
      label: "表面效果 / Surface",
      default: "glass",
      options: [
        { value: "glass", label: "磨砂玻璃 / Frosted glass" },
        { value: "solid", label: "实色 / Solid" },
      ],
    },
    {
      key: "density",
      type: "select",
      label: "信息密度 / Density",
      default: "comfortable",
      options: [
        { value: "comfortable", label: "舒适 / Comfortable" },
        { value: "compact", label: "紧凑 / Compact" },
      ],
    },
  ],
};
