---
title: "resumeSubmit"
kind: "property"
source: "https://reference.langchain.com/javascript/langchain-react/FlushPendingHeadlessToolInterruptsOptions/resumeSubmit"
descriptionZh: "接收批量工具结果生成的恢复命令，可同步或异步返回。"
status: "translated"
qualifiedName: "@langchain/react/FlushPendingHeadlessToolInterruptsOptions/resumeSubmit"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L431"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# resumeSubmit

所属类型：[`FlushPendingHeadlessToolInterruptsOptions`](https://reference.langchain.com/javascript/langchain-react/FlushPendingHeadlessToolInterruptsOptions#member-resumeSubmit-2)。

接收批量工具结果生成的恢复命令，可同步或异步返回。

## 签名 {#signature}

```javascript
resumeSubmit: (command: HeadlessToolResumeCommand) => void | Promise<void>
```

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L431)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
