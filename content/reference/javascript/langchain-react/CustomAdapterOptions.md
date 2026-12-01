---
title: CustomAdapterOptions
kind: alias
source: https://reference.langchain.com/javascript/langchain-react/CustomAdapterOptions
descriptionZh: 定义通过自有适配器接入 React 流的配置。
status: translated
qualifiedName: @langchain/react/CustomAdapterOptions
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-stream.ts#L48
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE
---

# CustomAdapterOptions

> `@langchain/react`

为 `useStream` 指定自定义传输适配器，转用 SDK 的 `StreamCustomAdapterOptions<StateType>`。`transport` 提供一个 `AgentServerAdapter` 实例。此分支不能传入 `apiUrl`、`apiKey`、`fetch` 或 `webSocketFactory`。

## 签名 {#signature}

```javascript
CustomAdapterOptions: StreamCustomAdapterOptions<StateType>
```
