---
title: "List"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/DatasetVersionService/List"
status: "translated"
qualifiedName: "langsmith.DatasetVersionService.List"
descriptionZh: "列出指定数据集的版本并返回一页结果。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/datasetversion.go#L41"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *DatasetVersionService) List(ctx context.Context, datasetID string, query DatasetVersionListParams, opts ...option.RequestOption) (res *pagination.OffsetPaginationTopLevelArray[DatasetVersion], err error)
```

## 说明

列出指定数据集的版本并返回一页结果。

结果按偏移量分页，每项都是 `DatasetVersion`。

## 参数 {#parameters}

### `ctx` {#ctx}

`context.Context`：请求上下文，可用于控制取消和截止时间。

### `datasetID` {#datasetID}

`string`：要列出版本的数据集 ID。

### `query` {#query}

[`DatasetVersionListParams`](https://reference.langchain.com/go/langsmith/DatasetVersionListParams)：可选的样例 ID、搜索条件、每页条数和偏移量。

### `opts` {#opts}

[`...option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：仅用于本次请求的选项，应用在服务级选项之后。
