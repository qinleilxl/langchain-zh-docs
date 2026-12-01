---
title: pipe
kind: method
source: https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool/pipe
descriptionZh: "创建一个依次执行多个 Runnable 的序列。前一个 Runnable 的输出作为下一个 Runnable 或类 Runnable 对象的输入。"
status: translated
qualifiedName: "@langchain/core/tools/DynamicStructuredTool/pipe"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L616
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
pipe<NewRunOutput>(
  coerceable: RunnableLike<RunOutput, NewRunOutput>
): Runnable<RunInput, Exclude<NewRunOutput, Error>>;
```

此条目属于 [`DynamicStructuredTool`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool)。

创建一个依次执行多个 Runnable 的序列。前一个 Runnable 的输出作为下一个 Runnable 或类 Runnable 对象的输入。

此成员继承自 [`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)。签名中的泛型沿用基类或基接口中的声明；具体输入和输出由当前工具类别决定。

## 参数 {#parameters}

### `coerceable` {#coerceable}

类型：`RunnableLike<ToolMessage<MessageStructure<MessageToolSet>> | ToolOutputT, NewRunOutput>`。

可传入 Runnable、函数，或值为函数或 Runnable 的对象。

相关类型：[`RunnableLike`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableLike)、[`ToolMessage`](https://reference.langchain.com/javascript/langchain-core/messages/tool/ToolMessage)、[`MessageStructure`](https://reference.langchain.com/javascript/langchain-core/messages/MessageStructure)、[`MessageToolSet`](https://reference.langchain.com/javascript/langchain-core/messages/MessageToolSet)。

## 返回值 {#returns}

返回依次运行当前 Runnable 和所提供操作的新 Runnable。

相关类型：[`RunnableLike`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableLike)、[`ToolMessage`](https://reference.langchain.com/javascript/langchain-core/messages/tool/ToolMessage)、[`MessageStructure`](https://reference.langchain.com/javascript/langchain-core/messages/MessageStructure)、[`MessageToolSet`](https://reference.langchain.com/javascript/langchain-core/messages/MessageToolSet)、[`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)、[`StructuredToolCallInput`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolCallInput)。

