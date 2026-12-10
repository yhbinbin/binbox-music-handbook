# 音乐组件规范

组件使用声明式、可序列化的 TypeScript Props，独立于文章；优先支持静态展示、可访问交互、响应式布局与明暗主题。数据模型、音频播放和时间调度应与 UI 分离。

## Envelope

`src/components/music/Envelope.tsx` 绘制简化的线性 ADSR。`attack`、`decay`、`release` 为 0–5000 毫秒，`sustain` 为 0–1；超出范围的输入会被限制。持续段显示为固定的示意长度，不代表实际按键持续时间。`interactive` 默认 `false`；设为 `true` 并使用 Astro hydration 可调整参数。组件不播放音频。

```mdx
import Envelope from "../../components/music/Envelope";

<Envelope
  client:load
  attack={20}
  decay={400}
  sustain={0.65}
  release={800}
  interactive
/>
```

从不同目录导入时调整相对路径；纯展示可省略 `client:load` 和 `interactive`。完整示例见 ADSR 文章与 `/lab/`。

## 规划（尚未实现）

- P0：PianoRoll、StepSequencer、ArrangementView、SignalFlow、PianoKeyboard。
- P1：MusicScore、Waveform、Spectrum、Oscillator、AutomationCurve、ModulationMatrix、FMAlgorithm。
- P2：SynthPanel、AudioCompare、MixerView、FilterResponse、EffectChain、InstrumentTimeline、InstrumentComparison。

先依据真实学习需求设计各组件 API；参照内容规范的音乐单位，不提前实现未使用的组件。
