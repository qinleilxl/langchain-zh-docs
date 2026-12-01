---
title: "GetDiff"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/DatasetVersionService/GetDiff"
status: "translated"
qualifiedName: "langsmith.DatasetVersionService.GetDiff"
descriptionZh: "比较同一数据集的两个版本，获取样例的变化。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/datasetversion.go#L68"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *DatasetVersionService) GetDiff(ctx context.Context, datasetID string, query DatasetVersionGetDiffParams, opts ...option.RequestOption) (res *DatasetVersionGetDiffResponse, err error)
```

## 说明

比较同一数据集的两个版本，获取样例的变化。

请求需指定起始版本 `from_version` 和目标版本 `to_version`；响应分别列出新增、修改和移除的样例 ID。

## 参数 {#parameters}

### `ctx` {#ctx}

`context.Context`：请求上下文，可用于控制取消和截止时间。

### `datasetID` {#datasetID}

`string`：要比较版本的数据集 ID。

### `query` {#query}

[`DatasetVersionGetDiffParams`](https://reference.langchain.com/go/langsmith/DatasetVersionGetDiffParams)：要比较的起始版本和目标版本，两者均为必填。

### `opts` {#opts}

[`...option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：仅用于本次请求的选项，应用在服务级选项之后。
