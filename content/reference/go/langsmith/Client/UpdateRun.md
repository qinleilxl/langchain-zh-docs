---
title: "UpdateRun"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/Client/UpdateRun"
status: "translated"
qualifiedName: "langsmith.Client.UpdateRun"
descriptionZh: "将更新运行记录的操作加入 multipart 写入队列。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/client.go#L178"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *Client) UpdateRun(run *RunUpdate) error
```

## 说明

将更新运行记录的操作加入 multipart 写入队列。

首次调用时，客户端延迟初始化追踪组件。队列随后发送用于更新运行记录的 multipart 数据；成功返回不表示服务端已应用更新。

## 参数 {#parameters}

### `run` {#run}

[`*RunUpdate`](https://reference.langchain.com/go/langsmith/RunUpdate)：要更新的运行记录及其更新内容。

## 返回值

返回追踪组件初始化、运行记录处理或入队错误；无错误时返回 `nil`。
