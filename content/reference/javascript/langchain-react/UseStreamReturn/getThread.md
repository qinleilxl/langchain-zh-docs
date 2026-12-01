---
title: "getThread"
kind: "method"
source: "https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/getThread"
descriptionZh: "返回已绑定的 `ThreadStream`。"
status: "translated"
qualifiedName: "@langchain/react/UseStreamReturn/getThread"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-stream.ts#L382"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# getThread

所属类型：[`UseStreamReturn`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn#member-getThread-1)。

返回已绑定的 `ThreadStream`。线程完成状态恢复或第一次提交完成之前，返回 `undefined`。界面应优先使用投影和选择器 Hook；原始订阅或状态命令等需要直接操作协议时，再使用此方法。

## 签名 {#signature}

```javascript
getThread(): ThreadStream<Record<string, unknown>> | undefined
```

## 返回值 {#returns}

`ThreadStream<Record<string, unknown>> | undefined`

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-stream.ts#L382)。
