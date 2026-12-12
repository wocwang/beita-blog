---
title: "cortico-world-avcall"
slug: coopanion-avcall
published: 2026-12-06
order: 100
description: "给 Coopanion 桌宠一个视频通话窗口：Live2D 表情、缩放、参数面板与本地语音转写字幕。"
image: ""
status: "active"
tags:
  - Coopanion
  - Live2D
  - TypeScript
---

## 项目是什么

把 Live2D 模型放进一个独立的通话窗口里，让桌宠真的像在和你打电话：表情、体型、镜头缩放，还有实时语音转写。

看起来只是「开个窗」，实际上每一层都在和渲染器、参数与时序打交道。

## 已完成的部分

- Live2D 表情与体型参数面板，按钮状态与模型实际参数保持一致
- 放开舞台缩放边界，放大后模型任意部位都能查看
- 接入本地语音识别旁路，实时生成双方字幕
- 全量参数表按输入 / 物理驱动 / 无效分组折叠展示

## 正在处理

- 物理演算在极端参数下的抖动
- 字幕延迟与说话人归属的细节
- 长时间通话时的内存占用
