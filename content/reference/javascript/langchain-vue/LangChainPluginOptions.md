---
title: LangChainPluginOptions
kind: interface
source: https://reference.langchain.com/javascript/langchain-vue/LangChainPluginOptions
descriptionZh: LangChain Vue 插件的配置选项。
status: translated
qualifiedName: @langchain/vue/LangChainPluginOptions
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/context.ts#L9
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# LangChainPluginOptions

> `@langchain/vue` 接口

LangChain Vue 插件的配置选项。

这些选项提供 `useStream` 会自动采用的默认值。

## 签名 {#signature}

```javascript
interface LangChainPluginOptions
```

## 属性 {#properties}

### `apiKey` {#member-apiKey-0}

`apiKey?: string`

用于向 LangGraph API 验证身份的 API 密钥。

### `apiUrl` {#member-apiUrl-1}

`apiUrl?: string`

LangGraph API 的基础 URL。

### `client` {#member-client-2}

`client?: Client`

已配置好的 `Client` 实例。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/context.ts#L9)。
