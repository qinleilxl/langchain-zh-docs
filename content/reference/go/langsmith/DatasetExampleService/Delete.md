---
title: "Delete"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/DatasetExampleService/Delete"
status: "translated"
qualifiedName: "langsmith.DatasetExampleService.Delete"
descriptionZh: "软删除数据集中的指定样例，并保留它的历史版本及对应附件。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/datasetexample.go#L43"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *DatasetExampleService) Delete(ctx context.Context, datasetID string, exampleID string, opts ...option.RequestOption) (err error)
```

## 说明

软删除数据集中的指定样例，并保留它的历史版本及对应附件。

如果最新版本已处于删除状态，请求仍会成功，但不会创建另一个版本。

删除时间取当前时间和略晚于最新版本的时间中较晚的一个。如果存在时间戳在未来的版本，查询最新版本时会立即反映删除状态；按时间戳查询时，只有查询时间达到或超过记录的删除时间，才会反映删除状态。

## 参数 {#parameters}

### `ctx` {#ctx}

`context.Context`：请求上下文，可用于控制取消和截止时间。

### `datasetID` {#datasetID}

`string`：样例所属的数据集 ID。

### `exampleID` {#exampleID}

`string`：要软删除的样例 ID。

### `opts` {#opts}

[`...option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：仅用于本次请求的选项，应用在服务级选项之后。
