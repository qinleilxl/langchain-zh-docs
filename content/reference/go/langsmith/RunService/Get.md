---
title: Get
kind: method
source: https://reference.langchain.com/go/langsmith/RunService/Get
status: translated
qualifiedName: langsmith.RunService.Get
descriptionZh: 通过兼容的 v1 方法按 ID 读取一条运行。
version: 0.32.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/run.go#L241
licenseSource: https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE
---

按 ID 读取一条运行。此方法访问 v1 读取接口，和 [`GetV1`](https://reference.langchain.com/go/langsmith/RunService/GetV1) 使用同一地址，但参数类型不同。

## 签名

```go
func (r *RunService) Get(ctx context.Context, runID string, body RunGetParams, opts ...option.RequestOption) (res *RunSchema, err error)
```

## 参数

- `ctx`（`context.Context`）：请求上下文，用于取消请求和传递截止时间。
- `runID`（`string`）：要读取的运行 ID。
- `body`（`RunGetParams`）：读取 v1 运行时的可选查询参数，可指定 `SessionID`、`StartTime`，或用 `ExcludeS3StoredAttributes`、`ExcludeSerialized`、`IncludeMessages` 控制返回内容。 参数名虽然是 `body`，其字段会序列化为 URL 查询参数。
- `opts`（`...option.RequestOption`）：可选的单次请求配置，在服务级选项之后应用。

## 请求

发送 `GET /api/v1/runs/{run_id}`。如果 `runID` 为空，SDK 直接返回 `missing required run_id parameter`。

## 返回值

成功时返回 `*RunSchema`。失败时通过 `err` 返回错误。

所属服务：[`RunService`](https://reference.langchain.com/go/langsmith/RunService)。
