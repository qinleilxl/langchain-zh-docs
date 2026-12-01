---
title: "ListAutoPaging"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/DatasetVersionService/ListAutoPaging"
status: "translated"
qualifiedName: "langsmith.DatasetVersionService.ListAutoPaging"
descriptionZh: "自动翻页遍历指定数据集的版本。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/datasetversion.go#L63"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *DatasetVersionService) ListAutoPaging(ctx context.Context, datasetID string, query DatasetVersionListParams, opts ...option.RequestOption) *pagination.OffsetPaginationTopLevelArrayAutoPager[DatasetVersion]
```

## 说明

自动翻页遍历指定数据集的版本。

返回一个自动分页迭代器，沿用 `List` 的偏移量分页方式。

## 参数 {#parameters}

### `ctx` {#ctx}

`context.Context`：请求上下文，可用于控制取消和截止时间。

### `datasetID` {#datasetID}

`string`：要遍历版本的数据集 ID。

### `query` {#query}

[`DatasetVersionListParams`](https://reference.langchain.com/go/langsmith/DatasetVersionListParams)：可选的样例 ID、搜索条件、每页条数和起始偏移量。

### `opts` {#opts}

[`...option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：仅用于本次请求的选项，应用在服务级选项之后。
