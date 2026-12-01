---
title: "ListV1"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/DatasetService/ListV1"
status: "translated"
qualifiedName: "langsmith.DatasetService.ListV1"
descriptionZh: "按查询条件和所有者列出数据集，返回一页结果。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/dataset.go#L131"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *DatasetService) ListV1(ctx context.Context, query DatasetListV1Params, opts ...option.RequestOption) (res *pagination.OffsetPaginationTopLevelArray[Dataset], err error)
```

## 说明

按查询条件和所有者列出数据集，返回一页结果。

此方法已弃用。请改用 `ListV2`；后者调用 `GET /api/v2/datasets` 并使用游标分页。

## 参数 {#parameters}

### `ctx` {#ctx}

`context.Context`：请求上下文，可用于控制取消和截止时间。

### `query` {#query}

[`DatasetListV1Params`](https://reference.langchain.com/go/langsmith/DatasetListV1Params)：v1 查询参数，包括数据集筛选条件、排序规则、每页条数和偏移量。

### `opts` {#opts}

[`...option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：仅用于本次请求的选项，应用在服务级选项之后。
