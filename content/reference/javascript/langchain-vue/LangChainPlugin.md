---
title: LangChainPlugin
kind: variable
source: https://reference.langchain.com/javascript/langchain-vue/LangChainPlugin
descriptionZh: 为整个 Vue 应用提供 LangGraph 配置默认值的插件。
status: translated
qualifiedName: @langchain/vue/LangChainPlugin
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/context.ts#L54
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# LangChainPlugin

> `@langchain/vue` 变量

为整个 Vue 应用提供 LangGraph 配置默认值的插件。

安装后，应用中的 `useStream` 组合式函数会自动使用已配置的 `apiUrl` 和 `client`，调用方不必再显式传入。

## 签名 {#signature}

```javascript
LangChainPlugin: Plugin<[LangChainPluginOptions?]>
```

## 示例 {#examples}

```typescript
import { createApp } from "vue";
import { LangChainPlugin } from "@langchain/vue";
import App from "./App.vue";

const app = createApp(App);
app.use(LangChainPlugin, {
  apiUrl: "http://localhost:2024",
});
app.mount("#app");
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/context.ts#L54)。
