---
title: "NewDecisionModel"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/EvaluatorService/NewDecisionModel"
status: "translated"
qualifiedName: "langsmith.EvaluatorService.NewDecisionModel"
descriptionZh: "创建决策模型评估器并关联到项目或数据集。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/evaluator.go#L55"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *EvaluatorService) NewDecisionModel(ctx context.Context, body EvaluatorNewDecisionModelParams, opts ...option.RequestOption) (res *Evaluator, err error)
```

## 说明

创建决策模型评估器并关联到项目或数据集。

根据提示词和问题创建 Jev、SemIf 或 OpenAI Decisions 评估器。每个问题的键会用作相应反馈的键。

## 参数 {#parameters}

### `ctx` {#ctx}

`context.Context`：控制请求取消和截止时间的上下文。

### `body` {#body}

[`EvaluatorNewDecisionModelParams`](https://reference.langchain.com/go/langsmith/EvaluatorNewDecisionModelParams)：评估器的提示词、问题及目标项目或数据集等配置。

### `opts` {#opts}

[`...option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：仅应用于此次操作的请求选项。
