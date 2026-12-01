---
title: Update
kind: method
source: https://reference.langchain.com/go/langsmith/RunService/Update
status: translated
qualifiedName: langsmith.RunService.Update
descriptionZh: 按运行 ID 更新指定字段。
version: 0.32.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/run.go#L58
licenseSource: https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE
---

按 ID 更新一条运行。请求体只应包含要修改的字段，服务端会忽略未知字段。

## 签名

```go
func (r *RunService) Update(ctx context.Context, runID string, body RunUpdateParams, opts ...option.RequestOption) (res *RunUpdateResponse, err error)
```

## 参数

- `ctx`（`context.Context`）：请求上下文，用于取消请求和传递截止时间。
- `runID`（`string`）：要更新的运行 ID。
- `body`（`RunUpdateParams`）：要修改的字段，放在 `RunUpdateParams.RunIngest` 中，并编码为顶层 JSON 对象。
- `opts`（`...option.RequestOption`）：可选的单次请求配置，在服务级选项之后应用。

## 请求

发送 `PATCH /api/v1/runs/{run_id}`。如果 `runID` 为空，SDK 不发送请求，直接返回 `missing required run_id parameter`。

## 返回值

成功时返回 `*RunUpdateResponse`。失败时通过 `err` 返回错误。

所属服务：[`RunService`](https://reference.langchain.com/go/langsmith/RunService)。
