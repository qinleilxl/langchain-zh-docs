---
title: "DatasetVersionService"
kind: "struct"
source: "https://reference.langchain.com/go/langsmith/DatasetVersionService"
status: "translated"
qualifiedName: "langsmith.DatasetVersionService"
descriptionZh: "提供访问 LangSmith 数据集版本 API 的方法。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/datasetversion.go#L27"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
type DatasetVersionService struct
```

## 说明

提供访问 LangSmith 数据集版本 API 的方法。

可列出或自动翻页遍历数据集版本，也可比较同一数据集的两个版本。

与客户端不同，此服务不会自动读取环境变量。请使用 `NewDatasetVersionService` 创建服务实例，无需直接构造该结构体。

## 字段

### `Options` {#member-Options-0}

[`[]option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：服务级请求选项，应用于此服务发出的每次请求。

## 方法

### [`List`](https://reference.langchain.com/go/langsmith/DatasetVersionService/List) {#member-List-0}

```go
func (r *DatasetVersionService) List(ctx context.Context, datasetID string, query DatasetVersionListParams, opts ...option.RequestOption) (res *pagination.OffsetPaginationTopLevelArray[DatasetVersion], err error)
```

列出指定数据集的版本并返回一页结果。

### [`ListAutoPaging`](https://reference.langchain.com/go/langsmith/DatasetVersionService/ListAutoPaging) {#member-ListAutoPaging-1}

```go
func (r *DatasetVersionService) ListAutoPaging(ctx context.Context, datasetID string, query DatasetVersionListParams, opts ...option.RequestOption) *pagination.OffsetPaginationTopLevelArrayAutoPager[DatasetVersion]
```

自动翻页遍历指定数据集的版本。

### [`GetDiff`](https://reference.langchain.com/go/langsmith/DatasetVersionService/GetDiff) {#member-GetDiff-2}

```go
func (r *DatasetVersionService) GetDiff(ctx context.Context, datasetID string, query DatasetVersionGetDiffParams, opts ...option.RequestOption) (res *DatasetVersionGetDiffResponse, err error)
```

比较同一数据集的两个版本，获取样例的变化。
