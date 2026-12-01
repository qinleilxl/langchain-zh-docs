---
title: "OnlineEvaluator"
kind: "struct"
source: "https://reference.langchain.com/go/langsmith/OnlineEvaluator"
status: "translated"
qualifiedName: "langsmith.OnlineEvaluator"
descriptionZh: "工作区中的在线评估器及其运行规则。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/onlineevaluator.go#L446"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
type OnlineEvaluator struct
```

## 说明

工作区中的在线评估器及其运行规则。

根据评估器类型，响应填入相应的 LLM 或代码评估器详情。

## 字段

### `ID` {#member-ID-0}

`string`：在线评估器的 ID。

### `CodeEvaluator` {#member-CodeEvaluator-1}

[`OnlineCodeEvaluator`](https://reference.langchain.com/go/langsmith/OnlineCodeEvaluator)：关联的代码评估器详情。

### `CreatedAt` {#member-CreatedAt-2}

`string`：创建时间字符串。

### `CreatedBy` {#member-CreatedBy-3}

`string`：创建者标识。

### `FeedbackKeys` {#member-FeedbackKeys-4}

`[]string`：评估器产生的反馈键。

### `IsManaged` {#member-IsManaged-5}

`bool`：是否为 LangChain Tuned Evaluator（当前为调优后的 Perceived Error 评判器）。数据库中的 NULL 按 `false` 处理。

### `LlmEvaluator` {#member-LlmEvaluator-6}

[`OnlineLlmEvaluator`](https://reference.langchain.com/go/langsmith/OnlineLlmEvaluator)：关联的 LLM 评估器详情；按评估器类型填入。

### `Metadata` {#member-Metadata-7}

`map[string]interface{}`：评估器的额外元数据。

### `Name` {#member-Name-8}

`string`：评估器名称。

### `RunRules` {#member-RunRules-9}

[`[]OnlineEvaluatorRunRule`](https://reference.langchain.com/go/langsmith/OnlineEvaluatorRunRule)：引用该评估器的运行规则。

### `TenantID` {#member-TenantID-10}

`string`：所属租户 ID。

### `Type` {#member-Type-11}

`OnlineEvaluatorType`：评估器的类型。

### `UpdatedAt` {#member-UpdatedAt-12}

`string`：最后更新时间字符串。

### `JSON` {#member-JSON-13}

`onlineEvaluatorJSON`：保存响应各字段的 JSON 元数据，可用来区分字段缺失和零值。

## 方法

### [`UnmarshalJSON`](https://reference.langchain.com/go/langsmith/OnlineEvaluator/UnmarshalJSON) {#member-UnmarshalJSON-0}

```go
func (r *OnlineEvaluator) UnmarshalJSON(data []byte) (err error)
```

将 JSON 数据解码到在线评估器结构体。
