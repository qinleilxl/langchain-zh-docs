---
title: "DatasetExampleService"
kind: "struct"
source: "https://reference.langchain.com/go/langsmith/DatasetExampleService"
status: "translated"
qualifiedName: "langsmith.DatasetExampleService"
descriptionZh: "提供访问 LangSmith 数据集样例 API 的方法。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/datasetexample.go#L24"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
type DatasetExampleService struct
```

## 说明

提供访问 LangSmith 数据集样例 API 的方法。

可软删除单个样例，也可为同一数据集中的多个样例批量更新元数据。

与客户端不同，此服务不会自动读取环境变量。请使用 `NewDatasetExampleService` 创建服务实例，无需直接构造该结构体。

## 字段

### `Options` {#member-Options-0}

[`[]option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：服务级请求选项，应用于此服务发出的每次请求。

## 方法

### [`Delete`](https://reference.langchain.com/go/langsmith/DatasetExampleService/Delete) {#member-Delete-0}

```go
func (r *DatasetExampleService) Delete(ctx context.Context, datasetID string, exampleID string, opts ...option.RequestOption) (err error)
```

软删除数据集中的指定样例，并保留它的历史版本及对应附件。

### [`UpdateMetadata`](https://reference.langchain.com/go/langsmith/DatasetExampleService/UpdateMetadata) {#member-UpdateMetadata-1}

```go
func (r *DatasetExampleService) UpdateMetadata(ctx context.Context, datasetID string, body DatasetExampleUpdateMetadataParams, opts ...option.RequestOption) (res *DatasetExampleUpdateMetadataResponse, err error)
```

按指定顺序对同一数据集内的多个样例应用相同的元数据变更。
