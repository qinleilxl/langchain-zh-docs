---
title: "ListV2"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/DatasetService/ListV2"
status: "translated"
qualifiedName: "langsmith.DatasetService.ListV2"
descriptionZh: "按查询参数筛选和排序，返回工作区内一页数据集。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/dataset.go#L159"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *DatasetService) ListV2(ctx context.Context, query DatasetListV2Params, opts ...option.RequestOption) (res *pagination.ItemsCursorGetPagination[Dataset], err error)
```

## 说明

按查询参数筛选和排序，返回工作区内一页数据集。

要获取下一页，请将当前响应中的 `next_cursor` 作为下一次请求的 `cursor`，并保持筛选条件和排序不变。最后一页的 `next_cursor` 为 `null`。

## 参数 {#parameters}

### `ctx` {#ctx}

`context.Context`：请求上下文，可用于控制取消和截止时间。

### `query` {#query}

[`DatasetListV2Params`](https://reference.langchain.com/go/langsmith/DatasetListV2Params)：筛选条件、排序规则、每页条数及可选的分页游标。

### `opts` {#opts}

[`...option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：仅用于本次请求的选项，应用在服务级选项之后。
