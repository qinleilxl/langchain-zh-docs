---
title: "FeedbackSchema"
kind: "struct"
source: "https://reference.langchain.com/go/langsmith/FeedbackSchema"
status: "translated"
qualifiedName: "langsmith.FeedbackSchema"
descriptionZh: "查询反馈时返回的响应结构。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/feedback.go#L374"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
type FeedbackSchema struct
```

## 说明

查询反馈时返回的响应结构。

反馈可以包含分数、值、评论、修正值以及与追踪数据的关联。部分字段可为 `null`。如果需要确定某字段是否出现在原始响应中，可读取相应的 `JSON` 元数据。

## 字段

### `ID` {#member-ID-0}

`string`：反馈 ID。

### `Key` {#member-Key-1}

`string`：反馈键，表示反馈的分类或指标。

### `Comment` {#member-Comment-2}

`string`：反馈评论。

### `ComparativeExperimentID` {#member-ComparativeExperimentID-3}

`string`：关联的对比实验 ID。

### `Correction` {#member-Correction-4}

[`FeedbackSchemaCorrectionUnion`](https://reference.langchain.com/go/langsmith/FeedbackSchemaCorrectionUnion)：反馈建议的修正值。

### `CreatedAt` {#member-CreatedAt-5}

`time.Time`：创建时间。

### `Extra` {#member-Extra-6}

`map[string]interface{}`：额外元数据。

### `FeedbackGroupID` {#member-FeedbackGroupID-7}

`string`：反馈组 ID。

### `FeedbackSource` {#member-FeedbackSource-8}

[`FeedbackSchemaFeedbackSource`](https://reference.langchain.com/go/langsmith/FeedbackSchemaFeedbackSource)：从数据库载入的反馈来源。

### `FeedbackThreadID` {#member-FeedbackThreadID-9}

`string`：反馈线程 ID。

### `IsRoot` {#member-IsRoot-10}

`bool`：是否为根反馈。

### `ModifiedAt` {#member-ModifiedAt-11}

`time.Time`：最后修改时间。

### `RunID` {#member-RunID-12}

`string`：关联的运行记录 ID。

### `Score` {#member-Score-13}

[`FeedbackSchemaScoreUnion`](https://reference.langchain.com/go/langsmith/FeedbackSchemaScoreUnion)：反馈评分。

### `SessionID` {#member-SessionID-14}

`string`：所属追踪项目 ID。

### `StartTime` {#member-StartTime-15}

`time.Time`：响应携带的开始时间。

### `TraceID` {#member-TraceID-16}

`string`：关联追踪的 ID。

### `Value` {#member-Value-17}

[`FeedbackSchemaValueUnion`](https://reference.langchain.com/go/langsmith/FeedbackSchemaValueUnion)：反馈值，与 `Score` 分开表示。

### `JSON` {#member-JSON-18}

`feedbackSchemaJSON`：保存响应各字段的 JSON 元数据，可用来区分字段缺失和零值。

## 方法

### [`UnmarshalJSON`](https://reference.langchain.com/go/langsmith/FeedbackSchema/UnmarshalJSON) {#member-UnmarshalJSON-0}

```go
func (r *FeedbackSchema) UnmarshalJSON(data []byte) (err error)
```

将 JSON 数据解码到反馈结构体。
