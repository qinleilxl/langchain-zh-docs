---
title: "ListAutoPaging"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/DatasetService/ListAutoPaging"
status: "translated"
qualifiedName: "langsmith.DatasetService.ListAutoPaging"
descriptionZh: "按查询条件和所有者自动翻页遍历数据集。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/dataset.go#L287"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *DatasetService) ListAutoPaging(ctx context.Context, body DatasetListParams, opts ...option.RequestOption) *pagination.OffsetPaginationTopLevelArrayAutoPager[Dataset]
```

## 说明

按查询条件和所有者自动翻页遍历数据集。

返回一个自动分页迭代器，使用 `List` 的偏移量分页方式继续获取结果。虽然 Go 参数名为 `body`，`DatasetListParams` 实际会编码为 GET 请求的 URL 查询参数。

## 参数 {#parameters}

### `ctx` {#ctx}

`context.Context`：请求上下文，可用于控制取消和截止时间。

### `body` {#body}

[`DatasetListParams`](https://reference.langchain.com/go/langsmith/DatasetListParams)：数据集筛选、排序及起始偏移量，通过 URL 查询参数传入。

### `opts` {#opts}

[`...option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：仅用于本次请求的选项，应用在服务级选项之后。
