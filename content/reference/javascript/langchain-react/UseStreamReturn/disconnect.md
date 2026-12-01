---
title: "disconnect"
kind: "method"
source: "https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/disconnect"
descriptionZh: "断开客户端连接，但不取消服务端运行。"
status: "translated"
qualifiedName: "@langchain/react/UseStreamReturn/disconnect"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-stream.ts#L236"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# disconnect

所属类型：[`UseStreamReturn`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn#member-disconnect-0)。

断开客户端连接，但不取消服务端运行。等同于 `stop({ cancel: false })`，适用于以后还要接入该运行的场景。

## 签名 {#signature}

```javascript
disconnect(): Promise<void>
```

## 返回值 {#returns}

`Promise<void>`

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-stream.ts#L236)。
