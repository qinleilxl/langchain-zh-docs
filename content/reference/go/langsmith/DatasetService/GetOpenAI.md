---
title: "GetOpenAI"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/DatasetService/GetOpenAI"
status: "translated"
qualifiedName: "langsmith.DatasetService.GetOpenAI"
descriptionZh: "以 OpenAI Evals JSONL 格式下载数据集。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/dataset.go#L208"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *DatasetService) GetOpenAI(ctx context.Context, datasetID string, query DatasetGetOpenAIParams, opts ...option.RequestOption) (res *DatasetGetOpenAIResponse, err error)
```

## 说明

以 OpenAI Evals JSONL 格式下载数据集。

导出只包含 `as_of` 指定时间及之前的修改；省略时使用数据集的最新版本。

## 参数 {#parameters}

### `ctx` {#ctx}

`context.Context`：请求上下文，可用于控制取消和截止时间。

### `datasetID` {#datasetID}

`string`：要导出为 OpenAI Evals JSONL 格式的数据集 ID。

### `query` {#query}

[`DatasetGetOpenAIParams`](https://reference.langchain.com/go/langsmith/DatasetGetOpenAIParams)：可选的快照时间 `as_of`。

### `opts` {#opts}

[`...option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：仅用于本次请求的选项，应用在服务级选项之后。
