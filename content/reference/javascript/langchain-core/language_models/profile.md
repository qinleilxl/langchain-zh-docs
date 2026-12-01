---
title: language_models/profile
kind: module
source: https://reference.langchain.com/javascript/langchain-core/language_models/profile
descriptionZh: "表示语言模型的能力与限制，包括 token 上限、多模态、工具调用和结构化输出。"
status: translated
qualifiedName: "@langchain/core/language_models/profile"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/profile.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

模型能力描述用于查询模型是否支持某种输入或输出，以及它的上下文限制。这里提供的是类型接口，不会自行查询服务商或强制执行限制；缺失的可选字段也不等于该能力必定不受支持。

## 导入 {#signature}

```typescript
import { type ModelProfile } from "@langchain/core/language_models/profile";
```

## 接口 {#interfaces}

### [`ModelProfile`](https://reference.langchain.com/javascript/langchain-core/language_models/profile/ModelProfile) {#member-ModelProfile-0}

定义语言模型能力和约束的接口。包含最大输入或输出 token 数、图像和文件等多模态输入、推理、工具调用及结构化输出等可选字段。
