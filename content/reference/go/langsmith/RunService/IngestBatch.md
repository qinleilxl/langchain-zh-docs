---
title: IngestBatch
kind: method
source: https://reference.langchain.com/go/langsmith/RunService/IngestBatch
status: translated
qualifiedName: langsmith.RunService.IngestBatch
descriptionZh: 在一个 JSON 请求中批量采集运行。
version: 0.32.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/run.go#L89
licenseSource: https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE
---

通过一个 JSON 请求批量采集运行。请求体必须包含 `post`、`patch` 两个数组中的至少一个，数组内为运行对象。提交数百条运行时，优先用本方法代替逐条提交。字段特别大或包含附件时，`/runs/multipart` 更适合。

## 签名

```go
func (r *RunService) IngestBatch(ctx context.Context, body RunIngestBatchParams, opts ...option.RequestOption) (res *RunIngestBatchResponse, err error)
```

## 参数

- `ctx`（`context.Context`）：请求上下文，用于取消请求和传递截止时间。
- `body`（`RunIngestBatchParams`）：包含 `Post` 和/或 `Patch` 数组，每项是一个 `RunIngestParam`。
- `opts`（`...option.RequestOption`）：可选的单次请求配置，在服务级选项之后应用。

## 请求

发送 `POST /api/v1/runs/batch`。

## 返回值

成功时返回 `*RunIngestBatchResponse`。失败时通过 `err` 返回错误。

所属服务：[`RunService`](https://reference.langchain.com/go/langsmith/RunService)。
