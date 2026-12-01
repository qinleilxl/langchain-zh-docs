---
title: retrievers
kind: module
source: https://reference.langchain.com/javascript/langchain-core/retrievers
descriptionZh: "文档检索器的抽象基类、通用配置和检索接口。"
status: translated
qualifiedName: "@langchain/core/retrievers"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/retrievers/index.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

检索器以字符串作为查询，返回来自数据源的相关文档。自定义检索器可继承 `BaseRetriever`，只需在子类中实现检索逻辑。

## 导入 {#signature}

```typescript
import { ... } from "@langchain/core/retrievers";
```

## 类 {#classes}

### [`BaseRetriever`](https://reference.langchain.com/javascript/langchain-core/retrievers/BaseRetriever) {#member-BaseRetriever-0}

文档检索系统的抽象基类。处理字符串查询并从数据源返回最相关的文档。基类向派生检索器提供回调、标签和详细日志等公共属性和方法。自定义检索器应继承它，并在 `_getRelevantDocuments` 中实现检索逻辑。

## 接口 {#interfaces}

### [`BaseRetrieverInput`](https://reference.langchain.com/javascript/langchain-core/retrievers/BaseRetrieverInput) {#member-BaseRetrieverInput-0}

初始化 `BaseRetriever` 派生检索器的输入配置。这些通用字段用于设置回调、标签、元数据和日志详细程度，均为可选：

- `callbacks`：检索期间处理日志、错误、进度等事件的回调函数数组。
- `tags`：添加到检索操作的字符串标签，便于分类和追踪。
- `metadata`：随检索操作保存的键值信息，可用作日志或审计记录。
- `verbose`：设为 `true` 时启用详细的检索日志和输出，默认为 `false`。

### [`BaseRetrieverInterface`](https://reference.langchain.com/javascript/langchain-core/retrievers/BaseRetrieverInterface) {#member-BaseRetrieverInterface-1}

定义从数据源按查询检索相关文档的基本功能。通过统一的 `getRelevantDocuments` 方法，可取回符合查询条件的文档。
