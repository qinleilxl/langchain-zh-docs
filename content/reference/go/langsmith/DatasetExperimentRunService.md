---
title: "DatasetExperimentRunService"
kind: "struct"
source: "https://reference.langchain.com/go/langsmith/DatasetExperimentRunService"
status: "translated"
qualifiedName: "langsmith.DatasetExperimentRunService"
descriptionZh: "提供查询 LangSmith 数据集样例及其对应实验运行记录的方法。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/datasetexperimentrun.go#L26"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
type DatasetExperimentRunService struct
```

## 说明

提供查询 LangSmith 数据集样例及其对应实验运行记录的方法。

可按指定实验查询样例及其运行记录，也可使用游标自动翻页遍历结果。

与客户端不同，此服务不会自动读取环境变量。请使用 `NewDatasetExperimentRunService` 创建服务实例，无需直接构造该结构体。

## 字段

### `Options` {#member-Options-0}

[`[]option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：服务级请求选项，应用于此服务发出的每次请求。

## 方法

### [`Query`](https://reference.langchain.com/go/langsmith/DatasetExperimentRunService/Query) {#member-Query-0}

```go
func (r *DatasetExperimentRunService) Query(ctx context.Context, datasetID string, body DatasetExperimentRunQueryParams, opts ...option.RequestOption) (res *pagination.ItemsCursorPostPagination[DatasetExperimentRunQueryResponse], err error)
```

返回数据集中的一页样例，以及这些样例在指定实验中的运行记录。

### [`QueryAutoPaging`](https://reference.langchain.com/go/langsmith/DatasetExperimentRunService/QueryAutoPaging) {#member-QueryAutoPaging-1}

```go
func (r *DatasetExperimentRunService) QueryAutoPaging(ctx context.Context, datasetID string, body DatasetExperimentRunQueryParams, opts ...option.RequestOption) *pagination.ItemsCursorPostPaginationAutoPager[DatasetExperimentRunQueryResponse]
```

自动翻页遍历数据集样例及其在指定实验中的运行记录。
