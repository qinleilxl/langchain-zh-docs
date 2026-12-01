---
title: "CreateRun"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/Client/CreateRun"
status: "translated"
qualifiedName: "langsmith.Client.CreateRun"
descriptionZh: "将创建运行记录的操作加入 multipart 写入队列。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/client.go#L169"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *Client) CreateRun(run *RunCreate) error
```

## 说明

将创建运行记录的操作加入 multipart 写入队列。

首次调用时，客户端延迟初始化追踪组件。成功返回只表明入队过程未返回错误，不表示服务器已收到数据。完成所有写入后调用 [`Close`](https://reference.langchain.com/go/langsmith/Client/Close) 处理待发送数据。

## 参数 {#parameters}

### `run` {#run}

[`*RunCreate`](https://reference.langchain.com/go/langsmith/RunCreate)：待创建的运行记录。

## 返回值

返回追踪组件初始化、运行记录处理或入队错误；无错误时返回 `nil`。
