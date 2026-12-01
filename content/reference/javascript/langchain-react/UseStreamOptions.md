---
title: UseStreamOptions
kind: alias
source: https://reference.langchain.com/javascript/langchain-react/UseStreamOptions
descriptionZh: 统一 React 流的 Agent Server 选项和自定义适配器选项。
status: translated
qualifiedName: @langchain/react/UseStreamOptions
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-stream.ts#L51
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE
---

# UseStreamOptions

> `@langchain/react`

React `useStream` 的参数类型，使用 SDK 的 `StreamUseStreamOptions<StateType>`。这是以 `transport` 为判别字段的联合类型，分别对应 [`AgentServerOptions`](https://reference.langchain.com/javascript/langchain-react/AgentServerOptions) 和 [`CustomAdapterOptions`](https://reference.langchain.com/javascript/langchain-react/CustomAdapterOptions)。

## 签名 {#signature}

```javascript
UseStreamOptions: StreamUseStreamOptions<StateType>
```
