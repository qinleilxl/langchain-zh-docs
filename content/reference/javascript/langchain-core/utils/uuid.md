---
title: utils/uuid
kind: module
source: https://reference.langchain.com/javascript/langchain-core/utils/uuid
descriptionZh: "导出 UUID 的生成、解析、验证和版本相关类型。"
status: translated
qualifiedName: "@langchain/core/utils/uuid"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/utils/uuid/index.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

本模块集中导出 UUID 相关函数与类型。函数以导出变量的形式列在官方模块索引中。

## 导入 {#signature}

将省略号替换为要导入的符号。

```typescript
import { ... } from "@langchain/core/utils/uuid";
```

## 类型别名 {#type-aliases}

### [`NonSharedArrayBuffer`](https://reference.langchain.com/javascript/langchain-core/utils/uuid/NonSharedArrayBuffer) {#member-NonSharedArrayBuffer-0}

模块重新导出的缓冲区类型。

### [`UUIDTypes`](https://reference.langchain.com/javascript/langchain-core/utils/uuid/UUIDTypes) {#member-UUIDTypes-1}

模块重新导出的 UUID 输入类型。

### [`Version1Options`](https://reference.langchain.com/javascript/langchain-core/utils/uuid/Version1Options) {#member-Version1Options-2}

UUID v1 生成选项类型。

### [`Version4Options`](https://reference.langchain.com/javascript/langchain-core/utils/uuid/Version4Options) {#member-Version4Options-3}

UUID v4 生成选项类型。

### [`Version6Options`](https://reference.langchain.com/javascript/langchain-core/utils/uuid/Version6Options) {#member-Version6Options-4}

UUID v6 生成选项类型。

### [`Version7Options`](https://reference.langchain.com/javascript/langchain-core/utils/uuid/Version7Options) {#member-Version7Options-5}

UUID v7 生成选项类型。

## 变量 {#variables}

### `MAX` {#member-MAX-0}

`MAX: "ffffffff-ffff-ffff-ffff-ffffffffffff"`

最大 UUID 常量。

### `NIL` {#member-NIL-1}

`NIL: "00000000-0000-0000-0000-000000000000"`

全零的 Nil UUID 常量。

### `parse` {#member-parse-2}

`parse: (uuid: string)`

将 UUID 字符串解析成字节数组。

### `stringify` {#member-stringify-3}

`stringify: (arr: Uint8Array, offset: number = 0)`

从字节数组构造 UUID 字符串，可指定起始偏移。

### `v1` {#member-v1-4}

`v1: (options?: Version1Options, buf?: undefined, offset?: number)`

生成第 1 版 UUID。

### `v4` {#member-v4-5}

`v4: (options?: Version4Options, buf?: undefined, offset?: number)`

生成第 4 版 UUID。

### `v5` {#member-v5-6}

`v5: typeof v5`

生成第 5 版 UUID。

### `v6` {#member-v6-7}

`v6: (options?: Version1Options, buf?: undefined, offset?: number)`

生成第 6 版 UUID。

### `v7` {#member-v7-8}

`v7: (options?: Version7Options, buf?: undefined, offset?: number)`

生成第 7 版 UUID。

### `validate` {#member-validate-9}

`validate: (uuid: unknown)`

检查传入值是否为有效的 UUID。

### `version` {#member-version-10}

`version: (uuid: string)`

读取 UUID 的版本号。
