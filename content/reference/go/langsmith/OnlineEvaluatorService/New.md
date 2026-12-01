---
title: "New"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/OnlineEvaluatorService/New"
status: "translated"
qualifiedName: "langsmith.OnlineEvaluatorService.New"
descriptionZh: "为当前工作区创建 LLM 评估器或代码评估器。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/onlineevaluator.go#L41"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *OnlineEvaluatorService) New(ctx context.Context, body OnlineEvaluatorNewParams, opts ...option.RequestOption) (res *CreateOnlineEvaluatorResponse, err error)
```

## 说明

为当前工作区创建 LLM 评估器或代码评估器。

通过请求参数提供与评估器类型对应的配置。成功时返回创建结果。

## 参数 {#parameters}

### `ctx` {#ctx}

`context.Context`：控制请求取消和截止时间的上下文。

### `body` {#body}

[`OnlineEvaluatorNewParams`](https://reference.langchain.com/go/langsmith/OnlineEvaluatorNewParams)：评估器的名称、类型及 LLM 或代码配置。

### `opts` {#opts}

[`...option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：仅应用于此次操作的请求选项。
