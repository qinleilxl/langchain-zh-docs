---
title: injectStream
kind: function
source: https://reference.langchain.com/javascript/langchain-angular/injectStream
descriptionZh: 在 Angular 的注入上下文中获取与组件生命周期绑定的流 API。
status: translated
qualifiedName: @langchain/angular/injectStream
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-angular/src/inject-stream.ts#L36
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE
---

# injectStream

> `@langchain/angular`

连接 Angular 与原生支持 v2 协议的流运行时。

可在组件、指令或服务的字段初始化器中调用，将 `StreamApi` 绑定到当前的 `DestroyRef`：

```ts
@Component({ template: `<div>{{ stream.messages() | json }}</div>` })
export class Chat {
  readonly stream = injectStream({
    assistantId: "agent",
    apiUrl: "http://localhost:2024",
  });
}
```

无参数调用时，查找之前通过 `provideStream` 注册的共享 `StreamApi`；如果找不到祖先提供者，则抛出异常。

必须在 Angular 的注入上下文中调用。

## 签名 {#signature}

```javascript
injectStream<T = Record<string, unknown>, InterruptType = unknown, ConfigurableType extends object = Record<string, unknown>>(): StreamApi<T, InterruptType, ConfigurableType>
```

带选项的重载（见固定版本源码）：

```typescript
export function injectStream<
  T = Record<string, unknown>,
  InterruptType = unknown,
  ConfigurableType extends object = Record<string, unknown>,
>(
  options: UseStreamOptions<InferStateType<T>>
): StreamApi<T, InterruptType, ConfigurableType>;
```

## 返回值 {#returns}

`StreamApi<T, InterruptType, ConfigurableType>`
