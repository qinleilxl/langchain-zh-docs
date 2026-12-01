---
title: "Upload"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/DatasetService/Upload"
status: "translated"
qualifiedName: "langsmith.DatasetService.Upload"
descriptionZh: "上传 CSV 或 JSONL 文件并据此创建数据集。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/dataset.go#L261"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *DatasetService) Upload(ctx context.Context, body DatasetUploadParams, opts ...option.RequestOption) (res *Dataset, err error)
```

## 说明

上传 CSV 或 JSONL 文件并据此创建数据集。

使用`multipart/form-data` 表单提交文件和输入字段列表，两者均为必填项。还可指定输出字段、元数据字段、字段映射和数据集名称等参数。成功时返回新建的 `Dataset`。

## 参数 {#parameters}

### `ctx` {#ctx}

`context.Context`：请求上下文，可用于控制取消和截止时间。

### `body` {#body}

[`DatasetUploadParams`](https://reference.langchain.com/go/langsmith/DatasetUploadParams)：上传文件、输入字段列表及其他可选的导入设置。

### `opts` {#opts}

[`...option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：仅用于本次请求的选项，应用在服务级选项之后。
