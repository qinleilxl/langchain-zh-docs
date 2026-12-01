---
title: _pick
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnablePick/_pick
descriptionZh: 从输入对象中取出预先指定的键。
status: translated
qualifiedName: "@langchain/core/runnables/RunnablePick/_pick"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L3410
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# _pick

> `RunnablePick` 的方法。自 v1.4 起提供。

从输入对象中取出预先指定的键。

只有一个字符串键时直接返回该键的值。传入键数组时，返回包含这些键的对象，并跳过值为 `undefined` 的字段；没有可选字段时返回 `undefined`。

## 签名 {#signature}

```typescript
_pick(input: RunInput): Promise<RunOutput>
```

## 参数 {#parameters}

### `input` {#input}

类型：`RunInput`。必填。要处理的输入。

## 返回值 {#returns}

`Promise<RunOutput>`。解析为单个值、筛选后的对象或 `undefined`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L3410)
