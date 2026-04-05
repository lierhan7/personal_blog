---
title: "GSD 常用命令速查：核心命令、使用顺序与场景选择"
description: "一篇面向实际开发的 GSD 命令速查文章，整理核心命令、推荐使用顺序、典型场景选择和常见误区。"
pubDate: 2026-04-05
tags: ["GSD", "Copilot", "Claude Code", "AI 编程", "命令行"]
---

如果你已经知道 GSD 是什么，也跑过一两次流程，接下来最常见的问题通常不是“它能做什么”，而是：**我现在到底该用哪个命令？**

这也是很多人卡住的地方。因为 GSD 命令并不少，名字看起来又很接近，比如：

- `/gsd-quick`
- `/gsd-plan-phase`
- `/gsd-execute-phase`
- `/gsd-next`
- `/gsd-fast`

如果不把这些命令放回真实开发场景里看，就很容易变成“都知道，但用的时候还是犹豫”。

这篇文章不讲抽象原理，专门解决三个问题：

1. 最值得优先记住的命令有哪些
2. 不同场景下应该先用哪个命令
3. 一套更务实的推荐使用顺序是什么

> 系列导航
>
> 第 1 篇：[Get Shit Done 详细教程：从安装到完整工作流实战](/blog/get-shit-done-detailed-guide)
>
> 第 2 篇：[在 Copilot 里完整跑一遍 GSD：从安装到交付的实战流程](/blog/gsd-copilot-workflow-practice)
>
> 第 3 篇：GSD 常用命令速查：核心命令、使用顺序与场景选择（当前）

## 如果你只想先记最重要的命令

先给结论。绝大多数人日常真正高频使用的，其实是下面这些：

```text
/gsd-help
/gsd-quick
/gsd-discuss-phase 1
/gsd-plan-phase 1
/gsd-execute-phase 1
/gsd-verify-work 1
/gsd-next
/gsd-settings
```

如果你现在还没完全熟悉 GSD，先把这 8 个记住就够了。

它们大致可以分成四组：

- 入门与查看：`/gsd-help`
- 快速任务：`/gsd-quick`
- 标准 phase 工作流：`discuss -> plan -> execute -> verify`
- 辅助推进：`/gsd-next`、`/gsd-settings`

## 一张表先看懂：命令该在什么时候用

| 你现在的状态 | 最推荐命令 | 为什么 |
| --- | --- | --- |
| 刚安装完，不确定是否生效 | `/gsd-help` | 先验证命令是否可用 |
| 想试一个小任务 | `/gsd-quick` | 最轻量，能快速感受流程 |
| 已经有 phase，要先补清楚约束 | `/gsd-discuss-phase N` | 避免代理自己脑补 |
| phase 边界已清楚，准备拆任务 | `/gsd-plan-phase N` | 把大目标拆成可执行计划 |
| 计划已经通过，准备真正改代码 | `/gsd-execute-phase N` | 进入正式执行阶段 |
| 代码改完了，要做人工验收 | `/gsd-verify-work N` | 检查功能是否真的成立 |
| 不知道下一步该干什么 | `/gsd-next` | 让 GSD 按当前状态自动推进 |
| 想调整模型档位或工作流开关 | `/gsd-settings` | 修改流程配置 |

如果你只想记一句话，可以记这个：

> 小任务先 `quick`，正式功能走 `discuss -> plan -> execute -> verify`，拿不准时用 `next`。

## 核心命令 1：`/gsd-help`

```text
/gsd-help
```

这个命令最容易被低估。很多人觉得它只是帮助菜单，但实际上它有两个用途：

1. 验证安装是否成功
2. 快速确认当前运行时支持哪些命令

如果你刚装完 GSD，第一件事应该永远是先跑它，而不是直接上来做大任务。

适用场景：

- 第一次安装后验证
- 换运行时后验证
- 忘记命令名时快速查找

## 核心命令 2：`/gsd-quick`

```text
/gsd-quick
```

这是我最建议新手先掌握的命令。它适合：

- 小功能
- 小修复
- 小型重构
- 一次性明确任务

为什么先学它？因为它比完整 phase 流程轻，但又保留了 GSD 的基本思路，不会让你一上来就被完整流程压住。

你还可以加参数：

```text
/gsd-quick --discuss --research --validate
```

这表示：

- 先补充上下文
- 再做一点研究
- 前后增加验证

适用场景：

- 第一次试用 GSD
- 需求比较小，但你仍然想要结构化过程
- 不值得单独起完整 phase 的任务

## 核心命令 3：`/gsd-discuss-phase N`

```text
/gsd-discuss-phase 1
```

很多人第一次接触它会误会，以为这是“多问几句”。其实它最重要的作用是：**把你脑子里已经默认成立的约束，显式说出来。**

例如你说“做一个管理页”，但这里至少可能藏着这些没说出来的决定：

- 偏高密度还是偏易读
- 是否要批量操作
- 空状态怎么处理
- 错误信息展示到什么程度

如果不先补这层，后面执行再强，也可能是朝错误方向稳定推进。

适用场景：

- phase 已经存在，但需求还偏粗
- 你对交互、接口格式或行为细节有明显偏好
- 你不想让代理按默认理解自行发挥

## 核心命令 4：`/gsd-plan-phase N`

```text
/gsd-plan-phase 1
```

Plan 阶段是整套流程里最像“项目经理”的一步。它会把一个 phase 拆成多个更稳的计划，让后续执行不至于失控。

如果你跳过 plan，直接想让代理在一个长对话里把所有事情做完，通常会很快遇到这些问题：

- 改动范围变大
- 文件改动顺序混乱
- 验证目标不清楚
- 最后说不清这次到底交付了什么

适用场景：

- phase 范围已经清楚，准备进入正式执行
- 你希望任务边界更稳、提交记录更清晰
- 你要做的功能已经超出“小修小补”范围

## 核心命令 5：`/gsd-execute-phase N`

```text
/gsd-execute-phase 1
```

这一步才是真正开始交付代码。它会基于计划和依赖关系组织执行，而不是单纯继续聊天。

你可以把它理解成：

- 按计划分批干活
- 能并行的就并行
- 有依赖的就按顺序推进

适用场景：

- 计划已经准备好
- 你要让代理真正开始落地实现
- 你希望执行过程和结果可回顾、可总结

## 核心命令 6：`/gsd-verify-work N`

```text
/gsd-verify-work 1
```

这是最容易被跳过、但最不该跳过的一步。

为什么？因为“代码已经改了”和“功能真的成立了”是两回事。Verify 阶段的价值，在于它逼你按交付结果确认，而不是凭感觉判断。

适用场景：

- phase 执行完成后
- 你需要确认真实用户路径能否跑通
- 你不想把“代码存在”误判成“需求完成”

## 核心命令 7：`/gsd-next`

```text
/gsd-next
```

这个命令很适合下面这类情况：

- 你中途离开过项目
- 当前 planning 状态有点乱
- 你不想自己判断下一步是继续 discuss、plan 还是 execute

它的作用很直接：根据当前项目状态，尽量把你送到下一个合理步骤。

适用场景：

- 恢复工作时
- 不确定流程走到哪一步时
- 想减少手工判断时

## 核心命令 8：`/gsd-settings`

```text
/gsd-settings
```

当你开始持续使用 GSD 后，这个命令会越来越重要。因为你迟早会碰到这些问题：

- 要不要开研究
- 要不要开 verifier
- 模型档位选 `quality` 还是 `balanced`
- discuss 模式要不要改成 assumptions

这类问题都不是“代码问题”，而是“工作流问题”。`/gsd-settings` 就是统一调整这些开关的入口。

适用场景：

- 已经跑过几轮流程，开始要调效率和成本平衡
- 想切换模型档位
- 想根据项目类型调整流程强度

## `quick`、`fast`、`phase` 命令到底怎么选？

这是最容易混的地方，我建议你这样记。

### 选 `quick`

当任务是一个完整但不太大的单体目标时，用它。

例如：

- 加一个筛选入口
- 修一个明确 bug
- 做一个小型重构

### 选 `phase` 流程

当任务已经值得你认真做边界管理、拆计划、做验收时，用：

```text
/gsd-discuss-phase N
/gsd-plan-phase N
/gsd-execute-phase N
/gsd-verify-work N
```

例如：

- 新增一个后台模块
- 做一整个 onboarding 流程
- 重做一块产品交互

### 选 `fast`

当任务非常小、非常明确、根本不值得起 planning 成本时，用它。

例如：

- 改一个字
- 调一个类名
- 补一条极小的文案

简单理解：

- 极小任务：`/gsd-fast`
- 中小任务：`/gsd-quick`
- 正式功能：phase 流程

## 一个更务实的推荐使用顺序

如果你是第一次真正把 GSD 用起来，我建议按这个顺序，不要反过来：

1. `/gsd-help`
2. `/gsd-quick`
3. `/gsd-discuss-phase 1`
4. `/gsd-plan-phase 1`
5. `/gsd-execute-phase 1`
6. `/gsd-verify-work 1`
7. `/gsd-next`
8. `/gsd-settings`

为什么这个顺序更稳？

- 先确认命令可用
- 再体验轻量工作流
- 再进入正式 phase 闭环
- 最后才去调配置

很多人一上来就想把所有设置研究明白，结果反而没真正跑起来。先跑通，再优化，通常更有效。

## 我最建议长期记住的 3 个判断句

如果你不想背所有命令，可以只记下面 3 句：

1. 小任务先 `quick`，不要上来就起完整 phase。
2. 正式功能一定走 `discuss -> plan -> execute -> verify`。
3. 拿不准下一步做什么时，先试 `next`。

这 3 句，已经能帮你覆盖大多数实际场景。

## 最容易犯的几个命令使用错误

### 1. 任务还没讲清楚就直接 execute

这通常会让代理在错误方向上稳定输出。

### 2. 把所有任务都丢给 quick

`quick` 很好用，但它不是所有任务都该用。只要任务开始变大，就应该老老实实回到 phase 流程。

### 3. 只看代码，不看 planning 文档

GSD 的真正价值很大一部分就在 planning 产物里。忽略它们，相当于没用完整套系统。

### 4. 执行后不做 verify

这会让你以为“做过了”，但不一定真的“做成了”。

## 总结

GSD 看起来命令很多，但真正高频的其实没有那么多。对大多数开发者来说，只要把下面这条主线用顺：

```text
/gsd-help
/gsd-quick
/gsd-discuss-phase N
/gsd-plan-phase N
/gsd-execute-phase N
/gsd-verify-work N
/gsd-next
```

你就已经掌握了这套工具最核心的价值。

命令本身不是重点。重点是你开始能判断：

- 现在是该先补上下文，还是先拆计划
- 这件事是小任务，还是正式功能
- 现在该继续执行，还是该先验收

一旦这个判断建立起来，GSD 才会从“很多命令”变成“真正好用的流程系统”。

## 系列导航

- 上一篇：[在 Copilot 里完整跑一遍 GSD：从安装到交付的实战流程](/blog/gsd-copilot-workflow-practice)
- 第一篇：[Get Shit Done 详细教程：从安装到完整工作流实战](/blog/get-shit-done-detailed-guide)

## 参考链接

- [GSD 官方仓库](https://github.com/gsd-build/get-shit-done)
- [get-shit-done-cc npm 页面](https://www.npmjs.com/package/get-shit-done-cc)
- [GSD User Guide](https://github.com/gsd-build/get-shit-done/blob/main/docs/USER-GUIDE.md)