---
title: "NewDatasetExperimentRunService"
kind: "function"
source: "https://reference.langchain.com/go/langsmith/NewDatasetExperimentRunService"
status: "translated"
qualifiedName: "langsmith.NewDatasetExperimentRunService"
descriptionZh: "创建数据集实验运行记录服务，并将指定选项应用于它发出的每次请求。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/datasetexperimentrun.go#L33"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func NewDatasetExperimentRunService(opts ...option.RequestOption) (r *DatasetExperimentRunService)
```

## 说明

创建数据集实验运行记录服务，并将指定选项应用于它发出的每次请求。

返回 `*DatasetExperimentRunService`。应用选项时，先应用父客户端（如有）的选项，再应用此处传入的选项，最后应用单次请求的选项。

## 参数 {#parameters}

### `opts` {#opts}

[`...option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：应用于新服务的每次请求的选项。
