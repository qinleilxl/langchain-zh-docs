---
title: utils/json_patch
kind: module
source: https://reference.langchain.com/javascript/langchain-core/utils/json_patch
descriptionZh: "比较 JSON 对象并应用 JSON Patch。"
status: translated
qualifiedName: "@langchain/core/utils/json_patch"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/utils/json_patch.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

`compare()` 生成补丁，`applyPatch()` 则将补丁操作应用到 JSON 文档。

## 导入 {#signature}

将省略号替换为要导入的符号。

```typescript
import { ... } from "@langchain/core/utils/json_patch";
```

## 函数 {#functions}

### [`applyPatch`](https://reference.langchain.com/javascript/langchain-core/utils/json_patch/applyPatch) {#member-applyPatch-0}

将完整的 JSON Patch 数组应用到 JSON 文档，返回补丁结果（含 `newDocument`）。函数按引用获取值，可能修改原文档和补丁；若要保留原始输入，请先克隆。原文以 `jsonpatch.applyPatch(document, jsonpatch._deepClone(patch))` 说明如何复制补丁。

### [`compare`](https://reference.langchain.com/javascript/langchain-core/utils/json_patch/compare) {#member-compare-1}

比较两个对象，并根据差异生成一组补丁操作。

## 类型别名 {#type-aliases}

### [`Operation`](https://reference.langchain.com/javascript/langchain-core/utils/json_patch/Operation) {#member-Operation-0}

JSON Patch 操作的类型。
