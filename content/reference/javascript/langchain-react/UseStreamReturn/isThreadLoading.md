---
title: "isThreadLoading"
kind: "property"
source: "https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/isThreadLoading"
descriptionZh: "活动线程通过 `thread.getState()` 恢复初始状态期间为 `true`。"
status: "translated"
qualifiedName: "@langchain/react/UseStreamReturn/isThreadLoading"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-stream.ts#L156"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# isThreadLoading

所属类型：[`UseStreamReturn`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn#member-isThreadLoading-7)。

活动线程通过 `thread.getState()` 恢复初始状态期间为 `true`。其含义与 `isLoading` 不同：这里只表示在任何用户提交之前，用来初始化 `values` 和 `messages` 的一次性加载。

## 签名 {#signature}

```javascript
isThreadLoading: boolean
```

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-stream.ts#L156)。
