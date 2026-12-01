---
title: getThread
kind: method
source: https://reference.langchain.com/javascript/langchain-vue/UseStreamReturn/getThread
descriptionZh: 取得当前绑定的线程流。
status: translated
qualifiedName: @langchain/vue/UseStreamReturn.getThread
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-stream.ts#L371
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# getThread

> `UseStreamReturn` 的方法，见 [`@langchain/vue`](https://reference.langchain.com/javascript/langchain-vue)。

如果已有绑定的线程流，则返回 [`ThreadStream`](https://reference.langchain.com/javascript/langchain-vue/ThreadStream)。构建界面时，优先使用现成的投影和选择器组合式函数；只有需要直接订阅协议事件、调用状态命令等底层操作时，才使用此方法。

## 签名 {#signature}

```typescript
getThread(): ThreadStream | undefined
```

## 返回值 {#returns}

已绑定时返回 [`ThreadStream`](https://reference.langchain.com/javascript/langchain-vue/ThreadStream)；线程尚未完成初始加载或首次提交时返回 `undefined`。

返回 [UseStreamReturn 的成员列表](https://reference.langchain.com/javascript/langchain-vue/UseStreamReturn#member-getThread-1)。

## 相关类型 {#related-types}

[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-stream.ts#L371)。
