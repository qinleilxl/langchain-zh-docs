---
title: "Delete"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/OnlineEvaluatorService/Delete"
status: "translated"
qualifiedName: "langsmith.OnlineEvaluatorService.Delete"
descriptionZh: "按 ID 删除在线评估器。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/onlineevaluator.go#L104"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *OnlineEvaluatorService) Delete(ctx context.Context, evaluatorID string, body OnlineEvaluatorDeleteParams, opts ...option.RequestOption) (err error)
```

## 说明

按 ID 删除在线评估器。

如果代码评估器仍处于 `ENQUEUED` 或 `BUILDING`，或者仍有运行规则引用该评估器且 `delete_run_rules` 为 `false`，服务端返回 HTTP 409。

如果 `delete_run_rules` 为 `true` 且没有正在进行的构建，服务端先删除同一租户内引用此评估器的所有运行规则。删除评估器记录后，外键级联会删除关联的 `llm_evaluators` 和 `code_evaluators` 记录。

## 参数 {#parameters}

### `ctx` {#ctx}

`context.Context`：控制请求取消和截止时间的上下文。

### `evaluatorID` {#evaluatorID}

`string`：要操作的评估器 ID。

### `body` {#body}

[`OnlineEvaluatorDeleteParams`](https://reference.langchain.com/go/langsmith/OnlineEvaluatorDeleteParams)：删除选项，包括是否先删除相关运行规则。

### `opts` {#opts}

[`...option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：仅应用于此次操作的请求选项。

## 返回值

返回错误；成功时返回 `nil`。
