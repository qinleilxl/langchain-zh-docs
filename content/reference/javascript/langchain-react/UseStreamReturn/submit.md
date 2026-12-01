---
title: "submit"
kind: "method"
source: "https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/submit"
descriptionZh: "在绑定的线程上派发新运行。"
status: "translated"
qualifiedName: "@langchain/react/UseStreamReturn/submit"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-stream.ts#L221"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# submit

所属类型：[`UseStreamReturn`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn#member-submit-5)。

在绑定的线程上派发新运行。输入基于 `Partial<StateType>`，因此 IDE 可以补全根 Hook 所声明的状态键。通过 `WidenUpdateMessages`，既支持线路协议格式的消息，也支持 `BaseMessage` 实例。

## 签名 {#signature}

```javascript
submit(input: WidenUpdateMessages<Partial<StateType>> | null | undefined, options?: StreamSubmitOptions<StateType, ConfigurableType>): Promise<void>
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="input"></span>`input` | `WidenUpdateMessages<Partial<StateType>> \| null \| undefined` | 是 | 要应用到新运行的部分状态；允许 `null` 或 `undefined`。 |
| <span id="options"></span>`options` | `StreamSubmitOptions<StateType, ConfigurableType>` | 否 | 可选的运行配置、线程覆盖、提交策略及错误回调。 |

## 返回值 {#returns}

`Promise<void>`

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-stream.ts#L221)。
