---
title: "handleHeadlessToolInterrupt"
kind: "function"
source: "https://reference.langchain.com/javascript/langchain-react/handleHeadlessToolInterrupt"
descriptionZh: "查找并执行单个工具，将结果包装成恢复中断所需的值。"
status: "translated"
qualifiedName: "@langchain/react/handleHeadlessToolInterrupt"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L155"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# handleHeadlessToolInterrupt

> `@langchain/react`

根据中断负载中的工具名查找并执行客户端实现。结果形如 `{ toolCallId: string | undefined, value: unknown }`；未注册工具或执行失败时，`value` 为形如 `{ error: string }` 的对象。

## 签名 {#signature}

```javascript
handleHeadlessToolInterrupt(interrupt: HeadlessToolInterrupt, tools: HeadlessToolImplementation<unknown, unknown>[], onTool?: OnToolCallback): Promise<__type>
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|------|------|
| <span id="interrupt"></span>`interrupt` | `HeadlessToolInterrupt` | 是 | 已经归一化的无界面工具中断。 |
| <span id="tools"></span>`tools` | `HeadlessToolImplementation<unknown, unknown>[]` | 是 | 用于查找匹配项的客户端工具实现列表。 |
| <span id="onTool"></span>`onTool` | `OnToolCallback` | 否 | 可选的工具生命周期事件回调。 |

## 返回值 {#returns}

`Promise<{ toolCallId: string | undefined; value: unknown }>`

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L155)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
