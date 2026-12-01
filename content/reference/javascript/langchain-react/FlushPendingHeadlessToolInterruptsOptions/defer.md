---
title: "defer"
kind: "property"
source: "https://reference.langchain.com/javascript/langchain-react/FlushPendingHeadlessToolInterruptsOptions/defer"
descriptionZh: "可选的执行调度器；未提供时直接调用收到的任务。"
status: "translated"
qualifiedName: "@langchain/react/FlushPendingHeadlessToolInterruptsOptions/defer"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L432"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# defer

所属类型：[`FlushPendingHeadlessToolInterruptsOptions`](https://reference.langchain.com/javascript/langchain-react/FlushPendingHeadlessToolInterruptsOptions#member-defer-0)。

可选的执行调度器；未提供时直接调用收到的任务。

## 签名 {#signature}

```javascript
defer: (run: () => void) => void
```

此属性在固定版本中为可选；上方生成的签名省略了可选标记。

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L432)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
