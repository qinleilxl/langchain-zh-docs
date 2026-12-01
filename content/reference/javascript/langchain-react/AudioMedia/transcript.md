---
title: "transcript"
kind: "property"
source: "https://reference.langchain.com/javascript/langchain-react/AudioMedia/transcript"
descriptionZh: "该消息中所有音频块的拼接转写文本。"
status: "translated"
qualifiedName: "@langchain/react/AudioMedia/transcript"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/media.ts#L145"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# transcript

所属类型：[`AudioMedia`](https://reference.langchain.com/javascript/langchain-react/AudioMedia#member-transcript-11)。

该消息中所有音频块的拼接转写文本。收到 `message-finish` 后兑现为拼接后的字符串；没有转写文本时兑现为 `undefined`。

## 签名 {#signature}

```javascript
transcript: Promise<string | undefined>
```

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/media.ts#L145)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
