---
title: "onError"
kind: "property"
source: "https://reference.langchain.com/javascript/langchain-react/UseChannelEffectOptions/onError"
descriptionZh: "当 `onEvent` 抛出错误时调用。"
status: "translated"
qualifiedName: "@langchain/react/UseChannelEffectOptions/onError"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/stream/projections/channel-effect.ts#L59"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# onError

所属类型：[`UseChannelEffectOptions`](https://reference.langchain.com/javascript/langchain-react/UseChannelEffectOptions#member-onError-2)。

当 `onEvent` 抛出错误时调用。未提供时会吞掉 `onEvent` 抛出的错误，避免一次失败的投递阻塞共享存储的通知循环或其他使用者。

## 签名 {#signature}

```javascript
onError: (error: unknown) => void
```

此属性在固定版本中为可选；上方生成的签名省略了可选标记。

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/stream/projections/channel-effect.ts#L59)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
