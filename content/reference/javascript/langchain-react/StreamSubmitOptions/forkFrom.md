---
title: "forkFrom"
kind: "property"
source: "https://reference.langchain.com/javascript/langchain-react/StreamSubmitOptions/forkFrom"
descriptionZh: "从指定检查点分叉，而不是从该线程的最新检查点开始。"
status: "translated"
qualifiedName: "@langchain/react/StreamSubmitOptions/forkFrom"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/stream/types.ts#L469"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# forkFrom

所属类型：[`StreamSubmitOptions`](https://reference.langchain.com/javascript/langchain-react/StreamSubmitOptions#member-forkFrom-2)。

从指定检查点分叉，而不是从该线程的最新检查点开始。SDK 在派发运行前将这个可选字段折叠到 `config.configurable.checkpoint_id`，服务端只接收兼容旧协议的配置字段。

## 签名 {#signature}

```javascript
forkFrom: string
```

此属性在固定版本中为可选；上方生成的签名省略了可选标记。

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/stream/types.ts#L469)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
