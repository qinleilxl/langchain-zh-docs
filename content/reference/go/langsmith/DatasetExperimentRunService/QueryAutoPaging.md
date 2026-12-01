---
title: "QueryAutoPaging"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/DatasetExperimentRunService/QueryAutoPaging"
status: "translated"
qualifiedName: "langsmith.DatasetExperimentRunService.QueryAutoPaging"
descriptionZh: "自动翻页遍历数据集样例及其在指定实验中的运行记录。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/datasetexperimentrun.go#L68"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *DatasetExperimentRunService) QueryAutoPaging(ctx context.Context, datasetID string, body DatasetExperimentRunQueryParams, opts ...option.RequestOption) *pagination.ItemsCursorPostPaginationAutoPager[DatasetExperimentRunQueryResponse]
```

## 说明

自动翻页遍历数据集样例及其在指定实验中的运行记录。

返回一个自动分页迭代器。底层响应采用标准的 `{items, next_cursor}` 结构，迭代器使用 `next_cursor` 继续获取后续页面。

自托管部署需使用 LangSmith v0.16 或更高版本。

必须提供非空的 `experiment_ids` 列表。可用 `example_ids` 将查询限定在最多 1,000 个样例中；`page_size` 默认为 20，最大为 100。省略 `selects` 时，每条运行记录只返回 `id`。

## 参数 {#parameters}

### `ctx` {#ctx}

`context.Context`：请求上下文，可用于控制取消和截止时间。

### `datasetID` {#datasetID}

`string`：要查询的数据集 ID。

### `body` {#body}

[`DatasetExperimentRunQueryParams`](https://reference.langchain.com/go/langsmith/DatasetExperimentRunQueryParams)：要查询的实验 ID 列表，以及可选的筛选、排序、运行记录字段选择和起始游标。

### `opts` {#opts}

[`...option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：仅用于本次请求的选项，应用在服务级选项之后。
