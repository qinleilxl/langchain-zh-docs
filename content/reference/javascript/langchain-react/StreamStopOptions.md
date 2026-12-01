---
title: StreamStopOptions
kind: interface
source: https://reference.langchain.com/javascript/langchain-react/StreamStopOptions
descriptionZh: 选择停止流时是否向服务端取消当前运行。
status: translated
qualifiedName: @langchain/react/StreamStopOptions
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/stream/types.ts#L54
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE
---

# StreamStopOptions

> `@langchain/react`

用于配置 `StreamController.stop` 或框架提供的 `stop()`。

## 签名 {#signature}

```javascript
interface StreamStopOptions
```

## 属性 {#properties}

- <span id="member-cancel-0"></span>`cancel?: boolean`：默认为 `true`。先通过 `client.runs.cancel` 向服务端发送取消请求，再断开客户端连接。设为 `false` 时只断开连接，适用于之后可能重新加入流、智能体需继续运行的场景。
