---
title: "TypeScript 高级类型体操：从入门到精通"
description: "探索 TypeScript 类型系统的深层能力，包括条件类型、映射类型、模板字面量类型等高级特性的实际应用场景。"
pubDate: 2026-02-08
tags: ["TypeScript", "类型系统", "前端", "编程语言"]
---

## 类型体操是什么？

在 TypeScript 的世界里，**类型体操**（Type Gymnastics）指的是利用 TypeScript 强大的类型系统，在类型层面进行复杂的逻辑运算和数据转换。它不仅仅是写类型注解，而是把类型当作一门编程语言来使用。

## 条件类型：类型层面的 if-else

```typescript
type IsString<T> = T extends string ? true : false;

type A = IsString<"hello">; // true
type B = IsString<42>;      // false
```

条件类型的真正威力在于与 `infer` 关键字的组合：

```typescript
// 提取函数返回类型
type ReturnType<T> = T extends (...args: any[]) => infer R ? R : never;

// 提取 Promise 内部类型
type UnwrapPromise<T> = T extends Promise<infer U> ? U : T;

type Result = UnwrapPromise<Promise<string>>; // string
```

## 映射类型：批量变换

映射类型让我们能够基于已有类型创建新类型：

```typescript
// 将所有属性变为可选
type Partial<T> = {
  [K in keyof T]?: T[K];
};

// 将所有属性变为只读
type Readonly<T> = {
  readonly [K in keyof T]: T[K];
};

// 深度只读
type DeepReadonly<T> = {
  readonly [K in keyof T]: T[K] extends object 
    ? DeepReadonly<T[K]> 
    : T[K];
};
```

## 模板字面量类型

TypeScript 4.1 引入的模板字面量类型，让字符串操作也能在类型层面完成：

```typescript
type EventName<T extends string> = `on${Capitalize<T>}`;

type ClickEvent = EventName<"click">; // "onClick"
type FocusEvent = EventName<"focus">; // "onFocus"

// 构建 CSS 属性类型
type CSSProperty = `${string}-${string}`;
```

## 实战：构建类型安全的路由系统

```typescript
type ExtractParams<T extends string> =
  T extends `${string}:${infer Param}/${infer Rest}`
    ? Param | ExtractParams<Rest>
    : T extends `${string}:${infer Param}`
      ? Param
      : never;

type Params = ExtractParams<"/users/:id/posts/:postId">;
// "id" | "postId"

function navigate<T extends string>(
  path: T,
  params: Record<ExtractParams<T>, string>
) {
  // 类型安全的路由导航
}

// ✅ 类型正确
navigate("/users/:id", { id: "123" });

// ❌ 编译错误：缺少 postId
navigate("/users/:id/posts/:postId", { id: "123" });
```

## 递归类型：深度操作

```typescript
// JSON 值类型
type JSONValue =
  | string
  | number
  | boolean
  | null
  | JSONValue[]
  | { [key: string]: JSONValue };

// 深度展开嵌套对象
type FlattenObject<T, Prefix extends string = ""> = {
  [K in keyof T as T[K] extends object
    ? never
    : `${Prefix}${K & string}`]: T[K];
} & (T extends object
  ? UnionToIntersection<
      {
        [K in keyof T]: T[K] extends object
          ? FlattenObject<T[K], `${Prefix}${K & string}.`>
          : {};
      }[keyof T]
    >
  : {});
```

## 建议

类型体操虽然有趣，但在实际项目中要注意：

- **可读性优先**：过于复杂的类型会降低代码可维护性
- **适度使用**：不是所有场景都需要复杂类型
- **团队共识**：确保团队成员能够理解和维护

> 类型系统的终极目标是**帮助开发者**，而不是创造智力竞赛。选择合适的复杂度，让类型成为你的助力而非阻力。
