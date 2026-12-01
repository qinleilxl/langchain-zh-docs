---
title: utils/context
kind: module
source: https://reference.langchain.com/javascript/langchain-core/utils/context
descriptionZh: "归一化多行模板字符串的空白和缩进。"
status: translated
qualifiedName: "@langchain/core/utils/context"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/utils/context.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

`context` 是一个模板标签函数，可用来编写提示词、说明等文本。

## 导入 {#signature}

将省略号替换为要导入的符号。

```typescript
import { ... } from "@langchain/core/utils/context";
```

## 函数 {#functions}

### [`context`](https://reference.langchain.com/javascript/langchain-core/utils/context/context) {#member-context-0}

通过带标签的模板字面量生成格式化的字符串。适合代码中的多行提示词和描述：移除各行共有的前导缩进，去除首尾空白，按插入位置对齐多行插值，并支持换行符、反引号、美元符号和左花括号等转义序列。

#### 示例

```typescript
import { context } from "@langchain/core/utils/context";

const role = "agent";
const prompt = context`
  You are an ${role}.
  Your task is to help users.
`;
// Returns: "You are an agent.\nYour task is to help users."
```

```typescript
// Multi-line interpolated values are aligned
const items = "- Item 1\n- Item 2\n- Item 3";
const message = context`
  Shopping list:
    ${items}
  End of list.
`;
// The items will be indented to match "    " (4 spaces)
```
