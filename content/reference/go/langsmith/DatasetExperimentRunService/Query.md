---
title: "Query"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/DatasetExperimentRunService/Query"
status: "translated"
qualifiedName: "langsmith.DatasetExperimentRunService.Query"
descriptionZh: "返回数据集中的一页样例，以及这些样例在指定实验中的运行记录。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/datasetexperimentrun.go#L43"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *DatasetExperimentRunService) Query(ctx context.Context, datasetID string, body DatasetExperimentRunQueryParams, opts ...option.RequestOption) (res *pagination.ItemsCursorPostPagination[DatasetExperimentRunQueryResponse], err error)
```

## 说明

返回数据集中的一页样例，以及这些样例在指定实验中的运行记录。

响应采用标准的 `{items, next_cursor}` 结构。首次请求省略 `cursor`；请求下一页时，传入上次响应中的 `next_cursor`。

自托管部署需使用 LangSmith v0.16 或更高版本。

必须提供非空的 `experiment_ids` 列表。可用 `example_ids` 将查询限定在最多 1,000 个样例中；`page_size` 默认为 20，最大为 100。省略 `selects` 时，每条运行记录只返回 `id`。

## 参数 {#parameters}

### `ctx` {#ctx}

`context.Context`：请求上下文，可用于控制取消和截止时间。

### `datasetID` {#datasetID}

`string`：要查询的数据集 ID。

### `body` {#body}

[`DatasetExperimentRunQueryParams`](https://reference.langchain.com/go/langsmith/DatasetExperimentRunQueryParams)：要查询的实验 ID 列表，以及可选的筛选、排序、运行记录字段选择和分页参数。

### `opts` {#opts}

[`...option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：仅用于本次请求的选项，应用在服务级选项之后。
