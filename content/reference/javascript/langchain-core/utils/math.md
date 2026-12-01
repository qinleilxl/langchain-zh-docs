---
title: utils/math
kind: module
source: https://reference.langchain.com/javascript/langchain-core/utils/math
descriptionZh: "提供向量距离、相似度和最大边际相关性计算。"
status: translated
qualifiedName: "@langchain/core/utils/math"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/utils/math.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

向量检索可用本模块的度量函数计算相关性，或用最大边际相关性（MMR）平衡相关性和结果多样性。

## 导入 {#signature}

将省略号替换为要导入的符号。

```typescript
import { ... } from "@langchain/core/utils/math";
```

## 函数 {#functions}

### [`cosineSimilarity`](https://reference.langchain.com/javascript/langchain-core/utils/math/cosineSimilarity) {#member-cosineSimilarity-0}

计算两个列数相同的矩阵中各行间的余弦相似度。

### [`euclideanDistance`](https://reference.langchain.com/javascript/langchain-core/utils/math/euclideanDistance) {#member-euclideanDistance-1}

计算两个矩阵中各行之间的欧氏距离。

### [`innerProduct`](https://reference.langchain.com/javascript/langchain-core/utils/math/innerProduct) {#member-innerProduct-2}

计算两个矩阵中各行之间的内积。

### [`matrixFunc`](https://reference.langchain.com/javascript/langchain-core/utils/math/matrixFunc) {#member-matrixFunc-3}

在两个列数相同的矩阵之间按行应用指定函数。

### [`maximalMarginalRelevance`](https://reference.langchain.com/javascript/langchain-core/utils/math/maximalMarginalRelevance) {#member-maximalMarginalRelevance-4}

实现最大边际相关性（MMR）算法，选择一组嵌入向量，使结果兼顾对查询向量的相关性和组内多样性。

### [`normalize`](https://reference.langchain.com/javascript/langchain-core/utils/math/normalize) {#member-normalize-5}

对距离或相似度矩阵进行归一化。
