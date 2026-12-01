---
title: _mergeStatus
kind: function
source: https://reference.langchain.com/javascript/langchain-core/messages/_mergeStatus
descriptionZh: 合并两个工具调用状态，优先保留错误。
status: translated
qualifiedName: "@langchain/core/messages/_mergeStatus"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L172
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# _mergeStatus

合并工具消息的状态。任意一侧为 `"error"` 时，结果都是 `"error"`；其余情况都返回 `"success"`，包括两侧均未提供状态的情况。

## 签名 {#signature}

```typescript
export function _mergeStatus(
  left?: "success" | "error",
  right?: "success" | "error"
): "success" | "error" | undefined;
```

## 参数 {#parameters}

### `left` {#left}

类型：`"success" | "error"`。可选。已有状态。

### `right` {#right}

类型：`"success" | "error"`。可选。要合并的新状态。

## 返回值 {#returns}

声明的返回类型为 `"success" | "error" | undefined`；当前实现只返回 `"success"` 或 `"error"`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L172)
