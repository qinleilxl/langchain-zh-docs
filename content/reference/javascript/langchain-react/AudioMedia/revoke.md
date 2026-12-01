---
title: "revoke"
kind: "method"
source: "https://reference.langchain.com/javascript/langchain-react/AudioMedia/revoke"
descriptionZh: "若当前缓存了对象 URL，则撤销它。"
status: "translated"
qualifiedName: "@langchain/react/AudioMedia/revoke"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/media.ts#L135"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# revoke

所属类型：[`AudioMedia`](https://reference.langchain.com/javascript/langchain-react/AudioMedia#member-revoke-0)。

若当前缓存了对象 URL，则撤销它。此后读取 `objectURL` 会从 `Blob` 生成新 URL。可重复调用。

## 签名 {#signature}

```javascript
revoke()
```

## 返回值 {#returns}

`void`

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/media.ts#L135)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
