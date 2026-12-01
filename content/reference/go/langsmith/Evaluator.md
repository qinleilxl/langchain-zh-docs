---
title: "Evaluator"
kind: "struct"
source: "https://reference.langchain.com/go/langsmith/Evaluator"
status: "translated"
qualifiedName: "langsmith.Evaluator"
descriptionZh: "运行规则的响应结构。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/evaluator.go#L154"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
type Evaluator struct
```

## 说明

运行规则的响应结构。

此结构保存规则的来源、触发条件、操作、评估器、支出限制和回填状态。响应中的部分字段可为 `null`；可查看 `JSON` 字段区分未返回的字段与 Go 零值。

## 字段

### `ID` {#member-ID-0}

`string`：运行规则 ID。

### `CreatedAt` {#member-CreatedAt-1}

`time.Time`：创建时间。

### `DisplayName` {#member-DisplayName-2}

`string`：规则在界面中的显示名称。

### `EvaluatorVersion` {#member-EvaluatorVersion-3}

`int64`：评估器版本。

### `SamplingRate` {#member-SamplingRate-4}

`float64`：运行规则使用的采样率。

### `TenantID` {#member-TenantID-5}

`string`：规则所属租户的 ID。

### `UpdatedAt` {#member-UpdatedAt-6}

`time.Time`：最后更新时间。

### `Webhooks` {#member-Webhooks-7}

[`[]EvaluatorWebhook`](https://reference.langchain.com/go/langsmith/EvaluatorWebhook)：规则触发的 Webhook。

### `AddToAnnotationQueueID` {#member-AddToAnnotationQueueID-8}

`string`：添加匹配记录的目标标注队列 ID。

### `AddToAnnotationQueueName` {#member-AddToAnnotationQueueName-9}

`string`：目标标注队列的名称。

### `AddToDatasetID` {#member-AddToDatasetID-10}

`string`：添加匹配记录的目标数据集 ID。

### `AddToDatasetName` {#member-AddToDatasetName-11}

`string`：目标数据集的名称。

### `AddToDatasetPreferCorrection` {#member-AddToDatasetPreferCorrection-12}

`bool`：添加到数据集时是否优先使用修正后的内容。

### `Alerts` {#member-Alerts-13}

[`[]EvaluatorPagerdutyAlert`](https://reference.langchain.com/go/langsmith/EvaluatorPagerdutyAlert)：PagerDuty 告警配置。

### `AlignmentAnnotationQueueID` {#member-AlignmentAnnotationQueueID-14}

`string`：用于评估对齐的标注队列 ID。

### `BackfillCompletedAt` {#member-BackfillCompletedAt-15}

`time.Time`：回填完成时间。

### `BackfillError` {#member-BackfillError-16}

`string`：回填错误信息。

### `BackfillFrom` {#member-BackfillFrom-17}

`time.Time`：回填范围的起始时间。

### `BackfillID` {#member-BackfillID-18}

`string`：回填任务 ID。

### `BackfillProgress` {#member-BackfillProgress-19}

`float64`：回填进度。

### `BackfillStatus` {#member-BackfillStatus-20}

`string`：回填状态。

### `CodeEvaluators` {#member-CodeEvaluators-21}

[`[]CodeEvaluatorTopLevel`](https://reference.langchain.com/go/langsmith/CodeEvaluatorTopLevel)：规则关联的代码评估器。

### `CorrectionsDatasetID` {#member-CorrectionsDatasetID-22}

`string`：保存修正样本的数据集 ID。

### `DatasetID` {#member-DatasetID-23}

`string`：规则关联的数据集 ID。

### `DatasetName` {#member-DatasetName-24}

`string`：规则关联的数据集名称。

### `EffectiveSpendLimit` {#member-EffectiveSpendLimit-25}

[`EvaluatorEffectiveSpendLimit`](https://reference.langchain.com/go/langsmith/EvaluatorEffectiveSpendLimit)：实际生效的支出限制。若规则设置了 `spend_limit`，则使用该值；否则在规则首次调用评估器后使用组织的默认限制。

### `EvaluatorID` {#member-EvaluatorID-26}

`string`：关联评估器的 ID。

### `EvaluatorName` {#member-EvaluatorName-27}

`string`：关联评估器的名称。

### `EvaluatorType` {#member-EvaluatorType-28}

`string`：关联评估器的类型。

### `Evaluators` {#member-Evaluators-29}

[`[]EvaluatorTopLevel`](https://reference.langchain.com/go/langsmith/EvaluatorTopLevel)：规则关联的评估器配置。

### `ExtendAnnotationQueueTraceRetention` {#member-ExtendAnnotationQueueTraceRetention-30}

`bool`：加入标注队列时是否延长追踪保留期限。

### `ExtendDatasetTraceRetention` {#member-ExtendDatasetTraceRetention-31}

`bool`：添加到数据集时是否延长追踪保留期限。

### `ExtendEvaluatorTraceRetention` {#member-ExtendEvaluatorTraceRetention-32}

`bool`：执行评估时是否延长追踪保留期限。

### `ExtendOnly` {#member-ExtendOnly-33}

`bool`：是否仅执行延长追踪保留期限的操作。

### `ExtendWebhookTraceRetention` {#member-ExtendWebhookTraceRetention-34}

`bool`：触发 Webhook 时是否延长追踪保留期限。

### `Filter` {#member-Filter-35}

`string`：运行记录的过滤表达式。

### `GroupBy` {#member-GroupBy-36}

`EvaluatorGroupBy`：评估分组方式。

### `IncludeExtendedStats` {#member-IncludeExtendedStats-37}

`bool`：是否包含扩展统计信息。

### `IsEnabled` {#member-IsEnabled-38}

`bool`：规则是否启用。

### `IsManagedEvaluator` {#member-IsManagedEvaluator-39}

`bool`：是否为托管评估器。

### `IsTracingDisabled` {#member-IsTracingDisabled-40}

`bool`：是否禁用追踪。

### `NumFewShotExamples` {#member-NumFewShotExamples-41}

`int64`：供评估器使用的少样本示例数。

### `SessionID` {#member-SessionID-42}

`string`：规则关联的追踪项目 ID。

### `SessionName` {#member-SessionName-43}

`string`：规则关联的追踪项目名称。

### `SpendLimit` {#member-SpendLimit-44}

[`EvaluatorSpendLimit`](https://reference.langchain.com/go/langsmith/EvaluatorSpendLimit)：规则配置的支出限制。

### `SpendUsd` {#member-SpendUsd-45}

`float64`：以美元计的支出。

### `ThreadFilter` {#member-ThreadFilter-46}

`string`：线程过滤表达式。

### `TraceCount` {#member-TraceCount-47}

`int64`：追踪数量。

### `TraceFilter` {#member-TraceFilter-48}

`string`：追踪过滤表达式。

### `Transient` {#member-Transient-49}

`bool`：规则是否为临时规则。

### `TreeFilter` {#member-TreeFilter-50}

`string`：运行树过滤表达式。

### `UseCorrectionsDataset` {#member-UseCorrectionsDataset-51}

`bool`：是否使用修正样本数据集。

### `JSON` {#member-JSON-52}

`evaluatorJSON`：保存响应各字段的 JSON 元数据，可用来区分字段缺失和零值。

## 方法

### [`UnmarshalJSON`](https://reference.langchain.com/go/langsmith/Evaluator/UnmarshalJSON) {#member-UnmarshalJSON-0}

```go
func (r *Evaluator) UnmarshalJSON(data []byte) (err error)
```

将 JSON 数据解码到运行规则结构体。
