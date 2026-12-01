---
title: "STREAM_CONTROLLER"
kind: "variable"
source: "https://reference.langchain.com/javascript/langchain-react/STREAM_CONTROLLER"
descriptionZh: "供选择器 Hook 访问共享流控制器的唯一 Symbol。"
status: "translated"
qualifiedName: "@langchain/react/STREAM_CONTROLLER"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-stream.ts#L65"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# STREAM_CONTROLLER

这是流 Hook 返回对象上一个以 Symbol 为键的内部字段，保存 `StreamController` 引用。配套的 `useMessages`、`useToolCalls` 等选择器 Hook 通过它访问共享的 `ChannelRegistry`。应用代码应优先使用选择器 Hook，而不是直接读取此字段。

该键以唯一 Symbol 类型导出，使 `useMessages(stream, target)` 等调用处都能正常进行类型收窄。

## 签名 {#signature}

```javascript
STREAM_CONTROLLER: unique symbol
```
