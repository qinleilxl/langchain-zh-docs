---
title: UseStreamReturn
kind: interface
source: https://reference.langchain.com/javascript/langchain-react/UseStreamReturn
descriptionZh: 定义 React 流句柄公开的状态、投影和控制方法。
status: translated
qualifiedName: @langchain/react/UseStreamReturn
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-stream.ts#L69
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE
---

# UseStreamReturn

> `@langchain/react`

[`useStream`](https://reference.langchain.com/javascript/langchain-react/useStream) 返回的流句柄。它包含根线程的状态投影和发现映射，也能提交和取消运行、断开传输连接或响应中断。各属性及方法的类型和语义见[返回值说明](https://reference.langchain.com/javascript/langchain-react/use-stream#return-values)。

## 签名 {#signature}

```javascript
interface UseStreamReturn
```

## 属性 {#properties}

- <span id="member-assistantId-0"></span>`assistantId`
- <span id="member-client-1"></span>`client`
- <span id="member-error-2"></span>`error`
- <span id="member-hydrationPromise-3"></span>`hydrationPromise`
- <span id="member-interrupt-4"></span>`interrupt`
- <span id="member-interrupts-5"></span>`interrupts`
- <span id="member-isLoading-6"></span>`isLoading`
- <span id="member-isThreadLoading-7"></span>`isThreadLoading`
- <span id="member-messages-8"></span>`messages`
- <span id="member-subagents-9"></span>`subagents`
- <span id="member-subgraphs-10"></span>`subgraphs`
- <span id="member-subgraphsByNode-11"></span>`subgraphsByNode`
- <span id="member-threadId-12"></span>`threadId`
- <span id="member-toolCalls-13"></span>`toolCalls`
- <span id="member-values-14"></span>`values`

## 方法 {#methods}

- <span id="member-disconnect-0"></span>[`disconnect()`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/disconnect)
- <span id="member-getThread-1"></span>[`getThread()`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/getThread)
- <span id="member-respond-2"></span>[`respond()`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/respond)
- <span id="member-respondAll-3"></span>[`respondAll()`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/respondAll)
- <span id="member-stop-4"></span>[`stop()`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/stop)
- <span id="member-submit-5"></span>[`submit()`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/submit)
