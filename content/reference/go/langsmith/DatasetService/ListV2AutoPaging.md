---
title: "ListV2AutoPaging"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/DatasetService/ListV2AutoPaging"
status: "translated"
qualifiedName: "langsmith.DatasetService.ListV2AutoPaging"
descriptionZh: "自动翻页遍历工作区内符合筛选和排序条件的数据集。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/dataset.go#L179"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *DatasetService) ListV2AutoPaging(ctx context.Context, query DatasetListV2Params, opts ...option.RequestOption) *pagination.ItemsCursorGetPaginationAutoPager[Dataset]
```

## 说明

自动翻页遍历工作区内符合筛选和排序条件的数据集。

该方法返回一个自动分页迭代器。分页时沿用相同的筛选条件和排序，将响应中的 `next_cursor` 用作下一页的 `cursor`；最后一页的 `next_cursor` 为 `null`。

## 参数 {#parameters}

### `ctx` {#ctx}

`context.Context`：请求上下文，可用于控制取消和截止时间。

### `query` {#query}

[`DatasetListV2Params`](https://reference.langchain.com/go/langsmith/DatasetListV2Params)：筛选条件、排序规则、每页条数及可选的起始游标。

### `opts` {#opts}

[`...option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：仅用于本次请求的选项，应用在服务级选项之后。
