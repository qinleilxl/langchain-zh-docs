---
title: Update2
kind: method
source: https://reference.langchain.com/go/langsmith/RunService/Update2
status: translated
qualifiedName: langsmith.RunService.Update2
descriptionZh: 使用 Update2 的参数类型更新指定运行。
version: 0.32.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/run.go#L229
licenseSource: https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE
---

按 ID 更新一条运行。请求体只应包含要修改的字段，服务端会忽略未知字段。

## 签名

```go
func (r *RunService) Update2(ctx context.Context, runID string, body RunUpdate2Params, opts ...option.RequestOption) (res *RunUpdate2Response, err error)
```

## 参数

- `ctx`（`context.Context`）：请求上下文，用于取消请求和传递截止时间。
- `runID`（`string`）：要更新的运行 ID。
- `body`（`RunUpdate2Params`）：要修改的字段，放在 `RunUpdate2Params.RunIngest` 中，并编码为顶层 JSON 对象。
- `opts`（`...option.RequestOption`）：可选的单次请求配置，在服务级选项之后应用。

## 请求

与 [`Update`](https://reference.langchain.com/go/langsmith/RunService/Update) 一样发送 `PATCH /api/v1/runs/{run_id}`，但使用自己的参数和响应类型。如果 `runID` 为空，SDK 直接返回 `missing required run_id parameter`。

## 返回值

成功时返回 `*RunUpdate2Response`。失败时通过 `err` 返回错误。

所属服务：[`RunService`](https://reference.langchain.com/go/langsmith/RunService)。
