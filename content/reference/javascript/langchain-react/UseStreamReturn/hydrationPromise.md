---
title: "hydrationPromise"
kind: "property"
source: "https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/hydrationPromise"
descriptionZh: "当前线程的初始状态恢复结束时兑现或拒绝的 Promise。"
status: "translated"
qualifiedName: "@langchain/react/UseStreamReturn/hydrationPromise"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-stream.ts#L164"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# hydrationPromise

所属类型：[`UseStreamReturn`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn#member-hydrationPromise-3)。

当前线程的初始状态恢复结束时兑现或拒绝的 Promise。Suspense 封装可在此次 `StreamController.hydrate` 完成前抛出它，让组件挂起。切换线程或更换 `threadId` 时会创建新的 Promise。

## 签名 {#signature}

```javascript
hydrationPromise: Promise<void>
```

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-stream.ts#L164)。
