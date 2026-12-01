---
title: "cancel"
kind: "property"
source: "https://reference.langchain.com/javascript/langchain-react/StreamStopOptions/cancel"
descriptionZh: "默认为 `true`，先通过 `client.runs.cancel` 请求服务端取消当前运行，再断开客户端传输。"
status: "translated"
qualifiedName: "@langchain/react/StreamStopOptions/cancel"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/stream/types.ts#L61"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# cancel

所属类型：[`StreamStopOptions`](https://reference.langchain.com/javascript/langchain-react/StreamStopOptions#member-cancel-0)。

默认为 `true`，先通过 `client.runs.cancel` 请求服务端取消当前运行，再断开客户端传输。设为 `false` 时只断开连接，让智能体继续运行，以便稍后重新接入。

## 签名 {#signature}

```javascript
cancel: boolean
```

此属性在固定版本中为可选；上方生成的签名省略了可选标记。

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/stream/types.ts#L61)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
