---
title: ThreadState
kind: interface
source: https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/ThreadState
descriptionZh: 描述线程的状态快照、检查点及下一步要执行的任务。
status: translated
qualifiedName: @langchain/langgraph-sdk/ThreadState
version: 2.0.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/f38b91c6ede1ca8416034825f3d80f3f9a4700ff/libs/sdk/src/schema.ts#L270
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/f38b91c6ede1ca8416034825f3d80f3f9a4700ff/LICENSE
---

# ThreadState

> `@langchain/langgraph-sdk`

表示 SDK 返回的线程状态快照。可以使用类型参数 `ValuesType` 指定 `values` 的结构；默认类型是 `DefaultValues`。

## 签名 {#signature}

```javascript
interface ThreadState
```

## 属性 {#properties}

- `checkpoint: Checkpoint`：此线程状态的检查点。
- `created_at: Optional<string>`：创建该状态的时间。
- `metadata: Metadata`：此状态的元数据。
- `next: string[]`：接下来要执行的节点。如果数组为空，线程已完成当前工作，等待新的输入。
- `parent_checkpoint: Optional<Checkpoint>`：父检查点；缺失时当前检查点就是根检查点。
- `tasks: Array<ThreadTask>`：本步骤要执行的任务。之前已尝试过的任务可能带有错误信息。
- `values: ValuesType`：该快照的状态值。
