---
title: "New"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/DatasetService/New"
status: "translated"
qualifiedName: "langsmith.DatasetService.New"
descriptionZh: "创建一个数据集。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/dataset.go#L60"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *DatasetService) New(ctx context.Context, body DatasetNewParams, opts ...option.RequestOption) (res *Dataset, err error)
```

## 说明

创建一个数据集。

在 `body` 中提供数据集名称和其他创建参数；成功时返回新建的 `Dataset`。

## 参数 {#parameters}

### `ctx` {#ctx}

`context.Context`：请求上下文，可用于控制取消和截止时间。

### `body` {#body}

[`DatasetNewParams`](https://reference.langchain.com/go/langsmith/DatasetNewParams)：创建数据集所需的名称及其他可选属性。

### `opts` {#opts}

[`...option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：仅用于本次请求的选项，应用在服务级选项之后。
