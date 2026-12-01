---
title: "EvaluatorListV2Params"
kind: "struct"
source: "https://reference.langchain.com/go/langsmith/EvaluatorListV2Params"
status: "translated"
qualifiedName: "langsmith.EvaluatorListV2Params"
descriptionZh: "指定工作区运行规则的查询条件与分页参数。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/evaluator.go#L1100"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
type EvaluatorListV2Params struct
```

## 说明

指定工作区运行规则的查询条件与分页参数。

未设置的 `param.Field` 字段不放入查询。后续页应使用服务端返回的游标，并保持上次查询的筛选条件不变。

## 字段

### `ID` {#member-ID-0}

[`param.Field[[]string]`](https://reference.langchain.com/go/langsmith/Field)：运行规则的 UUID 列表。

### `Cursor` {#member-Cursor-1}

[`param.Field[string]`](https://reference.langchain.com/go/langsmith/Field)：上一页返回的游标。

### `DatasetID` {#member-DatasetID-2}

[`param.Field[string]`](https://reference.langchain.com/go/langsmith/Field)：来源数据集的 UUID。

### `EvaluatorID` {#member-EvaluatorID-3}

[`param.Field[string]`](https://reference.langchain.com/go/langsmith/Field)：关联评估器的 UUID。

### `IncludeBackfillProgress` {#member-IncludeBackfillProgress-4}

[`param.Field[bool]`](https://reference.langchain.com/go/langsmith/Field)：是否返回回填进度。

### `NameContains` {#member-NameContains-5}

[`param.Field[string]`](https://reference.langchain.com/go/langsmith/Field)：不区分大小写的显示名称匹配模式。

### `PageSize` {#member-PageSize-6}

[`param.Field[int64]`](https://reference.langchain.com/go/langsmith/Field)：每页条目数。

### `ProjectID` {#member-ProjectID-7}

[`param.Field[string]`](https://reference.langchain.com/go/langsmith/Field)：来源追踪项目的 UUID。

### `TagValueID` {#member-TagValueID-8}

[`param.Field[[]string]`](https://reference.langchain.com/go/langsmith/Field)：来源须同时带有列表中所有标签值的 UUID。

### `Type` {#member-Type-9}

[`param.Field[EvaluatorListV2ParamsType]`](https://reference.langchain.com/go/langsmith/Field)：来源类型：`PROJECT`（追踪项目）或 `DATASET`（数据集）。

## 方法

### [`URLQuery`](https://reference.langchain.com/go/langsmith/EvaluatorListV2Params/URLQuery) {#member-URLQuery-0}

```go
func (r EvaluatorListV2Params) URLQuery() (v url.Values)
```

将运行规则查询参数序列化为 `url.Values`。
