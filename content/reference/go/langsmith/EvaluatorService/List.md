---
title: "List"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/EvaluatorService/List"
status: "translated"
qualifiedName: "langsmith.EvaluatorService.List"
descriptionZh: "列出运行规则。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/evaluator.go#L45"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *EvaluatorService) List(ctx context.Context, query EvaluatorListParams, opts ...option.RequestOption) (res *[]Evaluator, err error)
```

## 说明

列出运行规则。

此方法已弃用，计划于 2027 年 4 月 1 日移除。请改用 [`ListV2`](https://reference.langchain.com/go/langsmith/EvaluatorService/ListV2)，该方法调用 `GET /api/v2/runs/rules` 并返回游标分页结果。

## 参数 {#parameters}

### `ctx` {#ctx}

`context.Context`：控制请求取消和截止时间的上下文。

### `query` {#query}

[`EvaluatorListParams`](https://reference.langchain.com/go/langsmith/EvaluatorListParams)：筛选、分页或其他 URL 查询参数。

### `opts` {#opts}

[`...option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：仅应用于此次操作的请求选项。

## 返回值

返回运行规则切片的指针，或返回错误。
