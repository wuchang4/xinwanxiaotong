<!-- 皖校通 - AI前端实验室 -->
<!-- AI知识与前端开发融合的交互式知识平台 -->
<template>
  <div class="ai-lab sub-page-content">
    <!-- 顶部Hero区 - 动态粒子背景 -->
    <div class="ai-lab__hero">
      <div class="ai-lab__particles">
        <span v-for="n in 12" :key="n" class="ai-lab__particle" :style="particleStyle(n)"></span>
      </div>
      <div class="ai-lab__hero-content">
        <div class="ai-lab__badge">🤖 AI × Frontend</div>
        <h1 class="ai-lab__title">AI前端实验室</h1>
        <p class="ai-lab__subtitle">探索人工智能如何重塑前端开发的未来</p>
        <!-- 实时搜索栏 -->
        <div class="ai-lab__search-bar">
          <van-icon name="search" size="18" color="#9B8E7E" />
          <input
            v-model="searchKeyword"
            class="ai-lab__search-input"
            placeholder="搜索AI知识...（如：神经网络、React AI、ChatGPT）"
            @input="onSearch"
          />
          <span v-if="searchKeyword" class="ai-lab__search-clear" @click="clearSearch">✕</span>
        </div>
      </div>
    </div>

    <!-- 分类导航 - 横向滑动标签 -->
    <div class="ai-lab__nav">
      <div class="ai-lab__nav-scroll">
        <div
          v-for="cat in categories"
          :key="cat.id"
          :class="['ai-lab__nav-item', { 'ai-lab__nav-item--active': activeCategory === cat.id }]"
          @click="switchCategory(cat.id)"
        >
          <span class="ai-lab__nav-icon">{{ cat.icon }}</span>
          <span class="ai-lab__nav-name">{{ cat.name }}</span>
          <span class="ai-lab__nav-count">{{ cat.count }}篇</span>
        </div>
      </div>
    </div>

    <!-- 筛选标签 -->
    <div class="ai-lab__filters">
      <span
        v-for="tag in filterTags"
        :key="tag"
        :class="['ai-lab__filter-tag', { 'ai-lab__filter-tag--active': activeTags.includes(tag) }]"
        @click="toggleTag(tag)"
      >{{ tag }}</span>
    </div>

    <!-- AI技术时间线（可折叠） -->
    <div class="hui-card ai-lab__timeline-card">
      <div class="ai-lab__timeline-header" @click="showTimeline = !showTimeline">
        <span>📅 AI发展时间线</span>
        <van-icon :name="showTimeline ? 'arrow-up' : 'arrow-down'" size="16" color="#5B7B7A" />
      </div>
      <transition name="slide">
        <div v-if="showTimeline" class="ai-lab__timeline-body">
          <div v-for="(event, i) in timelineEvents" :key="i" class="ai-lab__timeline-event" @mouseenter="hoveredEvent = i" @mouseleave="hoveredEvent = null">
            <div :class="['ai-lab__timeline-dot', { 'ai-lab__timeline-dot--active': hoveredEvent === i }]"></div>
            <div :class="['ai-lab__timeline-year', { 'ai-lab__timeline-year--active': hoveredEvent === i }]">{{ event.year }}</div>
            <div :class="['ai-lab__timeline-text', { 'ai-lab__timeline-text--active': hoveredEvent === i }]">
              <strong>{{ event.title }}</strong>
              <p>{{ event.desc }}</p>
            </div>
          </div>
        </div>
      </transition>
    </div>

    <!-- 知识图谱可视化 -->
    <div class="hui-card ai-lab__graph-card">
      <div class="ai-lab__graph-header">🧠 AI知识图谱</div>
      <div class="ai-lab__graph-canvas" ref="graphCanvas">
        <!-- 中心节点 -->
        <div class="ai-lab__graph-center" @mouseenter="centerHover = true" @mouseleave="centerHover = false">
          <span>AI</span>
        </div>
        <!-- 分支节点 -->
        <div
          v-for="(node, i) in graphNodes"
          :key="i"
          :class="['ai-lab__graph-node', `ai-lab__graph-node--${i}`, { 'ai-lab__graph-node--active': activeGraphNode === i || centerHover }]"
          :style="{ '--angle': node.angle, '--dist': node.dist }"
          @click="selectGraphTopic(node.topic)"
          @mouseenter="activeGraphNode = i"
          @mouseleave="activeGraphNode = null"
        >
          {{ node.label }}
        </div>
        <!-- 连接线 SVG -->
        <svg class="ai-lab__graph-lines" viewBox="0 0 200 200">
          <line v-for="(node, i) in graphNodes" :key="'line'+i"
            x1="100" y1="100"
            :x2="100 + Math.cos(node.angle * Math.PI / 180) * node.dist"
            :y2="100 + Math.sin(node.angle * Math.PI / 180) * node.dist"
            :stroke="activeGraphNode === i || centerHover ? '#5B7B7A' : '#E8E0D4'"
            stroke-width="1.5"
            stroke-dasharray="4,2"
          />
        </svg>
      </div>
    </div>

    <!-- 知识卡片列表 -->
    <div class="ai-lab__list">
      <transition-group name="card-list" tag="div" class="ai-lab__cards">
        <div
          v-for="item in filteredKnowledge"
          :key="item.id"
          :class="['hui-card', 'ai-lab__card', `ai-lab__card--${item.level}`]"
          @click="openDetail(item)"
        >
          <!-- 卡片头部：分类色条 + 类型标签 -->
          <div class="ai-lab__card-header">
            <span :class="['ai-lab__card-category', `ai-lab__card-category--${getCategoryColor(item.category)}`]">{{ item.category }}</span>
            <span :class="['ai-lab__card-type', `ai-lab__card-type--${item.type}`]">{{ typeLabel(item.type) }}</span>
          </div>

          <!-- 标题 -->
          <h3 class="ai-lab__card-title">{{ item.title }}</h3>

          <!-- 描述 -->
          <p class="ai-lab__card-desc">{{ item.desc }}</p>

          <!-- 技术标签 -->
          <div class="ai-lab__card-tags">
            <span v-for="tag in item.tags.slice(0, 3)" :key="tag" class="ai-lab__card-tag">{{ tag }}</span>
          </div>

          <!-- 底部信息 -->
          <div class="ai-lab__card-footer">
            <span class="ai-lab__card-meta">
              <van-icon name="eye-o" size="12" /> {{ item.views }}
            </span>
            <span class="ai-lab__card-meta">
              <van-icon name="like-o" size="12" /> {{ item.likes }}
            </span>
            <span class="ai-lab__card-time">{{ item.readTime }}分钟阅读</span>
          </div>

          <!-- 难度指示器 -->
          <div class="ai-lab__card-level">
            <span v-for="n in 3" :key="n" :class="['ai-lab__level-dot', { 'ai-lab__level-dot--filled': n <= item.difficulty }]"></span>
          </div>
        </div>
      </transition-group>

      <!-- 空状态 -->
      <div v-if="filteredKnowledge.length === 0" class="ai-lab__empty">
        <div class="ai-lab__empty-icon">🔍</div>
        <div class="ai-lab__empty-title">未找到相关知识</div>
        <div class="ai-lab__empty-desc">试试其他关键词或切换分类</div>
      </div>
    </div>

    <!-- 详情弹窗 -->
    <van-popup v-model:show="showDetail" position="bottom" round :style="{ maxHeight: '85%' }">
      <div class="ai-lab__detail" v-if="detailItem">
        <div class="ai-lab__detail-header">
          <span :class="['ai-lab__detail-cat', `ai-lab__detail-cat--${getCategoryColor(detailItem.category)}`]">{{ detailItem.category }}</span>
          <van-icon name="cross" size="20" color="#9B8E7E" @click="showDetail = false" />
        </div>
        <h2 class="ai-lab__detail-title">{{ detailItem.title }}</h2>
        <div class="ai-lab__detail-meta">
          <span>👁 {{ detailItem.views }} 阅读</span>
          <span>❤️ {{ detailItem.likes }} 点赞</span>
          <span>⏱ {{ detailItem.readTime }} 分钟</span>
        </div>
        <div class="ai-lab__detail-content" v-html="sanitizeHTML(detailItem.content)"></div>
        <div class="ai-lab__detail-code" v-if="detailItem.codeExample">
          <div class="ai-lab__code-header">💻 代码示例</div>
          <pre class="ai-lab__code-block"><code>{{ detailItem.codeExample }}</code></pre>
        </div>
        <div class="ai-lab__detail-actions">
          <van-button round type="primary" icon="like-o">收藏</van-button>
          <van-button round plain icon="share-o">分享</van-button>
        </div>
      </div>
    </van-popup>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { showToast } from 'vant'

// ============ 分类定义 ============
const categories = [
  { id: 'all', name: '全部', icon: '🌐', count: 48 },
  { id: 'ml', name: '机器学习', icon: '🧠', count: 12 },
  { id: 'llm', name: '大语言模型', icon: '💬', count: 10 },
  { id: 'cv', name: '计算机视觉', icon: '👁', count: 8 },
  { id: 'frontend-ai', name: 'AI×前端', icon: '⚡', count: 10 },
  { id: 'tools', name: '工具与框架', icon: '🛠', count: 8 },
]

const filterTags = ['入门', '进阶', '实战', '原理', '最新']

// ============ AI知识数据库 ============
const knowledgeDB = ref([
  // ====== 大语言模型 ======
  {
    id: 1,
    category: '大语言模型',
    type: 'article',
    level: 'hot',
    title: 'ChatGPT原理深度解析：从Transformer到对话系统',
    desc: '深入理解GPT架构的核心原理，包括自注意力机制、位置编码、RLHF训练流程等关键概念。',
    tags: ['GPT', 'Transformer', 'NLP'],
    views: 12580, likes: 892, difficulty: 3, readTime: 15,
    content: `<h3>📌 核心概念</h3><p><b>Transformer架构</b>是现代大语言模型的基石。它通过<strong>自注意力机制(Self-Attention)</strong>让模型能够理解序列中任意两个位置之间的关系。</p>
<h3>🔑 关键技术点</h3><ul><li><b>多头注意力(Multi-Head Attention)</b>：并行计算多组注意力，捕获不同类型的关系</li><li><b>位置编码(Positional Encoding)</b>：为每个token添加位置信息</li><li><b>层归一化(Layer Normalization)</b>：稳定训练过程</li></ul>
<h3>💡 与前端的联系</h3><p>理解这些原理有助于你更好地使用AI编程助手（如Cursor、Copilot），以及构建基于LLM的前端应用。</p>`,
    codeExample: `// 前端调用OpenAI API示例
async function chatWithGPT(prompt) {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': \`Bearer \${API_KEY}\`
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7
    })
  })
  return response.json()
}`
  },
  {
    id: 2,
    category: '大语言模型',
    type: 'video',
    level: 'new',
    title: 'RAG检索增强生成：让AI拥有外部知识库',
    desc: 'RAG技术如何解决大模型的幻觉问题？向量数据库+Embedding的完整实践指南。',
    tags: ['RAG', 'Vector DB', 'Embedding'],
    views: 6890, likes: 456, difficulty: 2, readTime: 12,
    content: `<h3>🎯 RAG是什么？</h3><p>RAG(Retrieval-Augmented Generation)是一种将<strong>检索</strong>与<strong>生成</strong>结合的技术范式。</p><ul><li><b>问题</b>：大模型可能产生"幻觉"，即编造不存在的信息</li><li><b>解决方案</b>：先从知识库中检索相关文档，再让LLM基于文档回答</li></ul><h3>🏗️ 架构流程</h3><p>用户提问 → 向量检索 → 获取上下文 → LLM生成回答 → 返回结果</p>`,
    codeExample: `// 使用LangChain.js实现简单RAG
import { OpenAI } from 'langchain/llms/openai'
import { MemoryVectorStore } from 'langchain/vectorstores/memory'
import { OpenAIEmbeddings } from 'langchain/embeddings/openai'

const vectorStore = await MemoryVectorStore.fromDocuments(
  docs,
  new OpenAIEmbeddings()
)
const results = await vectorStore.similaritySearch(query, 3)`
  },
  {
    id: 3,
    category: '大语言模型',
    type: 'article',
    level: 'hot',
    title: 'Prompt Engineering完全指南：写出高质量提示词的艺术',
    desc: '从零基础到高级技巧，掌握与AI高效沟通的方法论。',
    tags: ['Prompt', '工程化', '最佳实践'],
    views: 15670, likes: 1234, difficulty: 1, readTime: 18,
    content: `<h3>✨ Prompt设计原则</h3><ol><li><b>明确角色</b>：告诉AI它是什么身份</li><li><b>具体指令</b>：避免模糊描述，给出明确步骤</li><li><b>提供示例</b>：Few-shot learning效果显著优于zero-shot</li><li><b>约束输出</b>：指定格式、长度、风格</li></ol><h3>🎨 高级技巧</h3><p>Chain-of-Thought(思维链)：引导AI逐步推理；Self-Consistency：多次采样取多数投票。</p>`
  },

  // ====== 机器学习 ======
  {
    id: 4,
    category: '机器学习',
    type: 'course',
    level: 'recommended',
    title: '神经网络入门：用纯JavaScript实现一个感知机',
    desc: '不依赖任何ML框架，从数学原理出发，手写一个可运行的前端神经网络。',
    tags: ['Neural Network', 'JS', '手写实现'],
    views: 9876, likes: 789, difficulty: 2, readTime: 20,
    content: `<h3>🧮 数学基础</h3><p>感知机(Perceptron)是最简单的神经网络单元：</p><pre>y = σ(w₁x₁ + w₂x₂ + ... + b)</pre><p>其中σ是激活函数(Sigmoid/ReLU)，w是权重，b是偏置。</p><h3>⚡ 前端实现优势</h3><p>用JS实现神经网络可以：<br/>• 在浏览器中实时可视化训练过程<br/>• 结合Canvas/WebGL绘制决策边界<br/>• 无需Python环境即可学习和实验</p>`,
    codeExample: `// 纯JS实现的简单感知机
class Perceptron {
  constructor(inputSize) {
    this.weights = Array(inputSize).fill(0).map(() => Math.random() * 2 - 1)
    this.bias = Math.random() * 2 - 1
    this.lr = 0.1 // 学习率
  }
  
  activate(x) { return x > 0 ? 1 : 0 } // 阶跃函数
  
  predict(inputs) {
    let sum = inputs.reduce((s, x, i) => s + x * this.weights[i], 0) + this.bias
    return this.activate(sum)
  }
  
  train(inputs, target) {
    const output = this.predict(inputs)
    const error = target - output
    // 权重更新规则
    this.weights = this.weights.map((w, i) => w + this.lr * error * inputs[i])
    this.bias += this.lr * error
    return error !== 0 // 返回是否更新了权重
  }
}`
  },
  {
    id: 5,
    category: '机器学习',
    type: 'article',
    level: 'normal',
    title: '梯度下降算法可视化：理解AI如何"学习"',
    desc: '通过交互式动画理解梯度下降的工作原理，直观感受损失函数的优化过程。',
    tags: ['梯度下降', '优化算法', '可视化'],
    views: 5678, likes: 423, difficulty: 2, readTime: 14,
    content: `<h3>📉 什么是梯度下降？</h3><p>想象你在山上迷路了，想走到山谷最低点。梯度下降就是：</p><ol><li>看脚下坡度最陡的方向（计算梯度）</li><li>往反方向迈一小步（更新参数）</li><li>重复直到到达底部（收敛）</li></ol><h3>🔄 变体对比</h3><table style="width:100%;border-collapse:collapse;font-size:13px;"><tr style="background:#f5f5f5;"><th>算法</th><th>特点</th></tr><tr><td>SGD</td><td>每次用一个样本，快但震荡</td></tr><tr><td>Adam</td><td>自适应学习率，最常用</td></tr><tr><td>Momentum</td><td>带惯性，加速收敛</td></tr></table>`
  },
  {
    id: 6,
    category: '机器学习',
    type: 'case',
    level: 'hot',
    title: '案例：用TensorFlow.js在浏览器中训练图像分类模型',
    desc: '完整实战教程：从数据准备、模型训练到前端部署的全流程。',
    tags: ['TF.js', '图像分类', '浏览器ML'],
    views: 11234, likes: 867, difficulty: 3, readTime: 25,
    content: `<h3>🎯 项目目标</h3><p>在浏览器中训练一个CNN模型，能够识别手写数字(0-9)，全程无需后端服务器！</p><h3>📦 技术栈</h3><ul><li><b>TensorFlow.js</b>：Google推出的浏览器端ML框架</li><li><b>Canvas API</b>：用于绘制和获取图像数据</li><li><b>Web Workers</b>：后台训练不阻塞UI</li></ul>`
  },

  // ====== 计算机视觉 ======
  {
    id: 7,
    category: '计算机视觉',
    type: 'article',
    level: 'new',
    title: 'YOLO目标检测原理：实时检测的魔法',
    desc: 'YOLO系列如何做到毫秒级检测？从v1到v8的技术演进全解析。',
    tags: ['YOLO', '目标检测', '实时'],
    views: 8901, likes: 654, difficulty: 3, readTime: 16,
    content: `<h3>🎯 YOLO核心思想</h3><p>You Only Look Once — 只需一次前向传播即可完成检测：</p><ol><li>将图像划分为S×S网格</li><li>每个网格预测B个边界框和置信度</li><li>同时预测C个类别的概率</li></ol><h3>📊 版本演进</h3><p>v1→v2(BatchNorm)→v3(Darknet53)→v4(CSP)→v5(PANet)→v8(YOLOv8/Ultralytics)</p>`
  },
  {
    id: 8,
    category: '计算机视觉',
    type: 'tutorial',
    level: 'normal',
    title: '前端图像处理：Canvas实现人脸检测与滤镜效果',
    desc: '使用face-api.js在浏览器中实现实时人脸检测，并添加趣味滤镜。',
    tags: ['face-api', 'Canvas', '滤镜'],
    views: 7654, likes: 543, difficulty: 2, readTime: 15,
    content: `<h3>📸 face-api.js简介</h3><p>基于TensorFlow.js的人脸检测库，支持：</p><ul><li>人脸检测(Face Detection)</li><li> landmark定位(68个关键点)</li><li>表情识别(Emotion Recognition)</li><li>年龄/性别估计</li></ul>`,
    codeExample: `// 浏览器端人脸检测示例
import * as faceapi from 'face-api.js'

await faceapi.nets.tinyFaceDetector.loadFromUri('/models')
const video = document.getElementById('video')
const canvas = document.getElementById('canvas')

setInterval(async () => {
  const detections = await faceapi.detectAllFaces(
    video, new faceapi.TinyFaceDetectorOptions()
  )
  const resizedDetections = faceapi.resizeResults(detections, video)
  canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height)
  faceapi.drawDetections(canvas, resizedDetections)
}, 100)`
  },

  // ====== AI×前端（重点！） ======
  {
    id: 9,
    category: 'AI×前端',
    type: 'article',
    level: 'hot',
    title: 'Vite AI：下一代AI驱动的前端构建工具',
    desc: 'AI如何融入前端工程化？从智能代码补全到自动化测试生成的全景图。',
    tags: ['Vite', 'AI工具', '工程化'],
    views: 13456, likes: 1089, difficulty: 2, readTime: 12,
    content: `<h3>🚀 AI正在重塑前端开发工作流</h3><table style="width:100%;font-size:13px;border-collapse:collapse;margin:12px 0;"><tr style="background:#e8f5e9;"><th>场景</th><th>传统方式</th><th>AI辅助</th></tr><tr><td>写组件</td><td>手动编码</td><td>Copilot/Cursor自动生成</td></tr><tr><td>写样式</td><td>CSS手写</td><td>v0.dev文字转UI</td></tr><tr><td>写测试</td><td>手动编写</td><td>AI根据代码自动生成</td></tr><tr><td>Debug</td><td>console.log</td><td>AI分析错误给出修复建议</td></tr><tr><td>文档</td><td>手动维护</td><td>AI自动生成API文档</td></tr></table>`
  },
  {
    id: 10,
    category: 'AI×前端',
    type: 'tutorial',
    level: 'recommended',
    title: '实战：用Vue3 + LangChain.js搭建AI对话组件',
    desc: '从零开始构建一个支持流式输出的AI聊天组件，集成到Vue项目中。',
    tags: ['Vue3', 'LangChain', 'SSE', '流式输出'],
    views: 10234, likes: 876, difficulty: 3, readTime: 22,
    content: `<h3>🏗️ 架构设计</h3><p>前端(Vue3) → SSE(Server-Sent Events) → 后端(LLM API)</p><h3>🔑 核心技术点</h3><ul><li><b>SSE流式传输</b>：使用EventSource接收逐字返回</li><li><b>Markdown渲染</b>：使用marked.js渲染AI回复中的代码块</li><li><b>打字动画</b>：模拟打字效果的微交互</li><li><b>消息持久化</b>：localStorage存储对话历史</li></ul>`,
    codeExample: `// Vue3 SSE流式请求Hook
export function useStreamChat() {
  const messages = ref([])
  const loading = ref(false)
  
  async function sendStreamMessage(content) {
    messages.value.push({ role: 'user', content })
    loading.value = true
    
    const assistantMsg = { role: 'assistant', content: '' }
    messages.value.push(assistantMsg)
    
    const res = await fetch('/api/chat/stream', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: content })
    })
    
    const reader = res.body.getReader()
    const decoder = new TextDecoder()
    
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      assistantMsg.content += decoder.decode(value, { stream: true })
    }
    loading.value = false
  }
  
  return { messages, sendStreamMessage, loading }
}`
  },
  {
    id: 11,
    category: 'AI×前端',
    type: 'case',
    level: 'hot',
    title: 'AIGC在前端的落地：AI生成图片/文本/代码的实际应用',
    desc: 'Stable Diffusion API接入、AI文案生成、AI代码审查等前沿实践。',
    tags: ['AIGC', 'Stable Diffusion', '实际应用'],
    views: 14567, likes: 1234, difficulty: 2, readTime: 18,
    content: `<h3>🎨 AIGC应用场景</h3><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0;">
<div style="padding:10px;background:#fff3e0;border-radius:8px;border-left:3px solid #ff9800;">
<b>图片生成</b><br/>产品展示图<br/>营销素材<br/>头像生成
</div>
<div style="padding:10px;background:#e3f2fd;border-radius:8px;border-left:3px solid #2196f3;">
<b>文本生成</b><br/>SEO文章<br/>商品描述<br/>邮件模板
</div>
<div style="padding:10px;background:#fce4ec;border-radius:8px;border-left:3px solid #e91e63;">
<b>代码生成</b><br/>组件骨架<br/>测试用例<br/>类型定义
</div>
<div style="padding:10px;background:#f3e5f5;border-radius:8px;border-left:3px solid #9c27b0;">
<b>UI生成</b><br/>原型图→代码<br/>设计稿还原<br/>响应式布局
</div>
</div>`
  },
  {
    id: 12,
    category: 'AI×前端',
    type: 'article',
    level: 'new',
    title: '智能表单：用ML提升用户体验的5种方式',
    desc: '智能输入提示、自动纠错、字段预填——让表单不再枯燥。',
    tags: ['表单', 'UX', '智能化'],
    views: 6789, likes: 456, difficulty: 1, readTime: 10,
    content: `<h3>💡 五种AI增强表单体验的方式</h3><ol><li><b>智能地址补全</b>：输入部分地址后自动联想完整地址</li><li><b>输入纠错</b>：检测拼写错误并提示修正</li><li><b>字段联动</b>：选择城市后自动填充区号/邮编</li><li><b>风险检测</b>：实时检测异常输入（如信用卡号格式错误）</li><li><b>个性化默认值</b>：根据历史行为预填常用选项</li></ol>`
  },

  // ====== 工具与框架 ======
  {
    id: 13,
    category: '工具与框架',
    type: 'comparison',
    level: 'recommended',
    title: '2025年前端AI开发工具横评：Cursor vs Copilot vs Windsurf',
    desc: '三大AI编程助手的详细对比，帮你选择最适合的工具。',
    tags: ['Cursor', 'Copilot', 'Windsurf', '对比'],
    views: 18901, likes: 1567, difficulty: 1, readTime: 14,
    content: `<h3>🔧 三大工具对比</h3><table style="width:100%;font-size:12px;border-collapse:collapse;margin:12px 0;"><tr style="background:#37474f;color:#fff;"><th>特性</th><th>Cursor</th><th>Copilot</th><th>Windsurf</th></tr><tr><td>价格</td><td>$20/月</td><td>$10/月</td><td>$15/月</td></tr><tr><td>IDE集成</td><td>独立IDE</td><td>VSCode插件</td><td>VSCode插件</td></tr><tr><td>上下文窗口</td><td>超大</td><td>有限</td><td>大</td></tr><tr><td>Agent能力</td><td>强(Cursor Tab)</td><td>弱</td><td>强(Cascade)</td></tr><tr><td>离线使用</td><td>支持</td><td>支持</td><td>有限</td></tr></table>`
  },
  {
    id: 14,
    category: '工具与框架',
    type: 'article',
    level: 'normal',
    title: 'Hugging Face Transformers.js：浏览器中运行开源大模型',
    desc: '无需GPU，直接在浏览器中加载和运行BERT、Whisper等开源模型。',
    tags: ['HuggingFace', 'Transformers.js', 'ONNX'],
    views: 5432, likes: 389, difficulty: 2, readTime: 16,
    content: `<h3>🤗 Transformers.js 是什么？</h3><p>HuggingFace推出的JavaScript版本Transformers库，让你能在浏览器中运行各种开源模型：</p><ul><li>NLP：BERT情感分析、文本分类、命名实体识别</li><li>语音：Whisper语音识别</li><li>CV：图像分类、目标检测</li><li>多模态：图像描述生成</li></ul>`,
    codeExample: `// 浏览器中使用Transformers.js
import { pipeline } from '@xenova/transformers'

// 创建情感分析pipeline
const classifier = await pipeline('sentiment-analysis', 'Xenova/distilbert-base-uncased-finetuned-sst-2-english')

const result = await classifier('I love building web applications!')
console.log(result)
// [{ label: 'POSITIVE', score: 0.9998 }]`
  },
])

// ============ 时间线数据 ============
const timelineEvents = ref([
  { year: '2017', title: 'Transformer诞生', desc: 'Google发表《Attention Is All You Need》' },
  { year: '2018', title: 'BERT/GPT-1', desc: '预训练模型时代开启' },
  { year: '2020', title: 'GPT-3', desc: '1750亿参数震惊业界' },
  { year: '2022', title: 'ChatGPT发布', desc: 'AI对话进入大众视野' },
  { year: '2023', title: 'GPT-4/Claude', desc: '多模态能力涌现' },
  { year: '2024', title: '前端AI元年', desc: 'v0.dev/Cursor/AI Component爆发' },
  { year: '2025', title: 'Agentic Frontend', desc: 'AI Agent自主完成前端任务' },
])

// ============ 知识图谱节点 ============
const graphNodes = ref([
  { label: 'NLP', topic: '自然语言处理', angle: -60, dist: 72 },
  { label: 'CV', topic: '计算机视觉', angle: 0, dist: 75 },
  { label: 'ML', topic: '机器学习', angle: 60, dist: 70 },
  { label: 'LLM', topic: '大语言模型', angle: 120, dist: 73 },
  { label: 'RAG', topic: '检索增强', angle: 180, dist: 71 },
  { label: 'AIGC', topic: '内容生成', angle: 240, dist: 74 },
  { label: 'Agent', topic: '智能代理', angle: 300, dist: 69 },
])

// ============ 状态变量 ============
const searchKeyword = ref('')
const activeCategory = ref('all')
const activeTags = ref([])
const showTimeline = ref(true)
const showDetail = ref(false)
const detailItem = ref(null)
const hoveredEvent = ref(null)
const centerHover = ref(false)
const activeGraphNode = ref(null)

// ============ 计算属性：过滤后的知识列表 ============
const filteredKnowledge = computed(() => {
  let list = knowledgeDB.value
  // 分类筛选
  if (activeCategory.value !== 'all') {
    const catMap = { ml: '机器学习', llm: '大语言模型', cv: '计算机视觉', 'frontend-ai': 'AI×前端', tools: '工具与框架' }
    list = list.filter(item => item.category === catMap[activeCategory.value])
  }
  // 标签筛选
  if (activeTags.value.length > 0) {
    list = list.filter(item =>
      activeTags.value.some(tag => item.tags.some(t => t.includes(tag)))
    )
  }
  // 关键词搜索
  if (searchKeyword.value.trim()) {
    const kw = searchKeyword.value.toLowerCase()
    list = list.filter(item =>
      item.title.toLowerCase().includes(kw) ||
      item.desc.toLowerCase().includes(kw) ||
      item.tags.some(t => t.toLowerCase().includes(kw)) ||
      item.category.toLowerCase().includes(kw)
    )
  }
  return list
})

// ============ 方法 ============

// 粒子动画样式
function particleStyle(n) {
  const size = 2 + Math.random() * 4
  return {
    width: `${size}px`,
    height: `${size}px`,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    animationDelay: `${Math.random() * 3}s`,
    animationDuration: `${3 + Math.random() * 4}s`,
  }
}

function switchCategory(id) {
  activeCategory.value = id
}

function toggleTag(tag) {
  const idx = activeTags.value.indexOf(tag)
  if (idx >= 0) activeTags.value.splice(idx, 1)
  else activeTags.value.push(tag)
}

function onSearch() {}

function clearSearch() {
  searchKeyword.value = ''
}

function getCategoryColor(cat) {
  const map = { '大语言模型': 'blue', '机器学习': 'green', '计算机视觉': 'orange', 'AI×前端': 'purple', '工具与框架': 'gray' }
  return map[cat] || 'blue'
}

function typeLabel(type) {
  const map = { article: '📄 文章', video: '🎬 视频', course: '📚 课程', case: '💼 案例', tutorial: '🛠 教程', comparison: '⚖️ 对比' }
  return map[type] || type
}

function openDetail(item) {
  detailItem.value = item
  showDetail.value = true
}

function selectGraphTopic(topic) {
  searchKeyword.value = topic
}

// HTML消毒函数 - 防止XSS攻击
function sanitizeHTML(html) {
  if (!html) return ''
  const temp = document.createElement('div')
  temp.textContent = html
  // 允许的安全标签白名单
  const safeHTML = html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/on\w+\s*=\s*"[^"]*"/gi, '')
    .replace(/on\w+\s*=\s*'[^']*'/gi, '')
    .replace(/javascript:/gi, '')
    .replace(/vbscript:/gi, '')
    .replace(/data:\s*text\/html/gi, '')
  return safeHTML
}
</script>

<style scoped>
/* ===== Hero区域 ===== */
.ai-lab__hero {
  position: relative;
  background: linear-gradient(135deg, #0D1B2A 0%, #1B263B 40%, #415A77 100%);
  padding: 32px 20px 36px;
  overflow: hidden;
  min-height: 220px;
}
/* 粒子动画 */
.ai-lab__particles { position: absolute; inset: 0; pointer-events: none; }
.ai-lab__particle {
  position: absolute;
  border-radius: 50%;
  background: rgba(255,255,255,0.35);
  animation: floatParticle linear infinite;
}
@keyframes floatParticle {
  0%, 100% { transform: translate(0, 0); opacity: 0.25; }
  33% { transform: translate(15px, -20px); opacity: 0.55; }
  66% { transform: translate(-10px, 15px); opacity: 0.35; }
}
/* Hero内容 */
.ai-lab__hero-content { position: relative; text-align: center; z-index: 1; }
.ai-lab__badge {
  display: inline-block;
  padding: 4px 14px;
  background: rgba(255,255,255,0.1);
  border: 1px solid rgba(255,255,255,0.2);
  border-radius: 20px;
  font-size: 12px;
  color: rgba(255,255,255,0.85);
  margin-bottom: 12px;
}
.ai-lab__title {
  font-family: var(--hui-font-display);
  font-size: 26px;
  font-weight: 800;
  color: #fff;
  letter-spacing: 3px;
  margin-bottom: 8px;
}
.ai-lab__subtitle {
  font-size: 14px;
  color: rgba(255,255,255,0.65);
  margin-bottom: 20px;
}
/* 搜索栏 */
.ai-lab__search-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  max-width: 420px;
  margin: 0 auto;
  padding: 10px 16px;
  background: rgba(255,255,255,0.95);
  border-radius: 24px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.15);
}
.ai-lab__search-input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 14px;
  color: #1a1a2e;
  background: transparent;
}
.ai-lab__search-input::placeholder { color: #9B8E7E; }
.ai-lab__search-clear {
  cursor: pointer;
  color: #9B8E7E;
  font-size: 14px;
  padding: 2px 6px;
}

/* ===== 分类导航 ===== */
.ai-lab__nav {
  background: #fff;
  padding: 12px 0;
  border-bottom: 1px solid #F0EAE0;
}
.ai-lab__nav-scroll {
  display: flex;
  gap: 8px;
  padding: 0 16px;
  overflow-x: auto;
  scrollbar-width: none;
}
.ai-lab__nav-scroll::-webkit-scrollbar { display: none; }
.ai-lab__nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 10px 14px;
  min-width: 64px;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.25s;
  background: #F7F3EE;
  border: 1.5px solid transparent;
  flex-shrink: 0;
}
.ai-lab__nav-item--active {
  background: linear-gradient(135deg, #1B263B, #415A77);
  border-color: transparent;
  color: #fff;
}
.ai-lab__nav-icon { font-size: 22px; }
.ai-lab__nav-name { font-size: 11px; font-weight: 600; white-space: nowrap; }
.ai-lab__nav-count { font-size: 10px; opacity: 0.6; }
.ai-lab__nav-item--active .ai-lab__nav-count { opacity: 0.8; }

/* ===== 筛选标签 ===== */
.ai-lab__filters {
  display: flex;
  gap: 8px;
  padding: 12px 16px;
  overflow-x: auto;
  scrollbar-width: none;
}
.ai-lab__filters::-webkit-scrollbar { display: none; }
.ai-lab__filter-tag {
  padding: 5px 14px;
  border-radius: 16px;
  font-size: 12px;
  color: #7A6F62;
  background: #F7F3EE;
  border: 1px solid #E8E0D4;
  white-space: nowrap;
  cursor: pointer;
  transition: all 0.2s;
}
.ai-lab__filter-tag--active {
  background: #5B7B7A;
  color: #fff;
  border-color: #5B7B7A;
}

/* ===== 时间线 ===== */
.ai-lab__timeline-card { margin: 12px 16px; }
.ai-lab__timeline-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 15px;
  font-weight: 700;
  color: #3D3229;
  cursor: pointer;
  user-select: none;
}
.ai-lab__timeline-body { padding-top: 12px; }
.ai-lab__timeline-event {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 10px 0;
  position: relative;
  cursor: default;
  transition: transform 0.2s;
}
.ai-lab__timeline-event:hover { transform: translateX(4px); }
.ai-lab__timeline-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #E8E0D4;
  margin-top: 5px;
  flex-shrink: 0;
  transition: all 0.3s;
}
.ai-lab__timeline-dot--active {
  background: #5B7B7A;
  box-shadow: 0 0 0 4px rgba(91,123,122,0.15);
  transform: scale(1.3);
}
.ai-lab__timeline-year {
  font-size: 13px;
  font-weight: 700;
  color: #5B7B7A;
  width: 42px;
  flex-shrink: 0;
  padding-top: 1px;
  transition: color 0.3s;
}
.ai-lab__timeline-year--active { color: #3D3229; }
.ai-lab__timeline-text { font-size: 13px; color: #7A6F62; line-height: 1.5; }
.ai-lab__timeline-text strong { color: #3D3229; display: block; margin-bottom: 2px; }
.ai-lab__timeline-text--active { color: #3D3229; }

/* slide过渡 */
.slide-enter-active, .slide-leave-active { transition: all 0.3s ease; }
.slide-enter-from, .slide-leave-to { opacity: 0; transform: translateY(-10px); }

/* ===== 知识图谱 ===== */
.ai-lab__graph-card { margin: 12px 16px; }
.ai-lab__graph-header { font-size: 15px; font-weight: 700; color: #3D3229; margin-bottom: 12px; }
.ai-lab__graph-canvas {
  position: relative;
  width: 100%;
  /* aspect-ratio fallback for older Safari */
  height: 0;
  padding-bottom: 100%;
  max-width: 320px;
  margin: 0 auto;
  background: linear-gradient(145deg, #fafafa, #f0f0f0);
  border-radius: 16px;
  overflow: hidden;
}
/* Modern browsers use aspect-ratio */
@supports (aspect-ratio: 1) {
  .ai-lab__graph-canvas {
    aspect-ratio: 1;
    padding-bottom: 0;
    height: auto;
  }
}
.ai-lab__graph-center {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: linear-gradient(135deg, #1B263B, #415A77);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 800;
  z-index: 2;
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
}
.ai-lab__graph-center:hover { transform: translate(-50%, -50%) scale(1.1); box-shadow: 0 0 24px rgba(27,38,59,0.3); }
.ai-lab__graph-lines {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
}
.ai-lab__graph-node {
  position: absolute;
  left: calc(50% + cos(var(--angle) * 1deg) * var(--dist) * 1px - 28px);
  top: calc(50% + sin(var(--angle) * 1deg) * var(--dist) * 1px - 14px);
  padding: 5px 12px;
  border-radius: 14px;
  font-size: 12px;
  font-weight: 600;
  color: #5B7B7A;
  background: #fff;
  border: 1.5px solid #E8E0D4;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  z-index: 1;
  white-space: nowrap;
}
.ai-lab__graph-node:hover, .ai-lab__graph-node--active {
  background: #5B7B7A;
  color: #fff;
  border-color: #5B7B7A;
  transform: scale(1.08);
  box-shadow: 0 4px 12px rgba(91,123,122,0.25);
}

/* ===== 知识卡片 ===== */
.ai-lab__list { padding: 0 16px 24px; }
.ai-lab__card {
  padding: 16px;
  margin-bottom: 12px;
  cursor: pointer;
  transition: transform 0.25s, box-shadow 0.25s;
  position: relative;
  overflow: hidden;
}
.ai-lab__card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 24px rgba(61,50,41,0.1);
}
/* 卡片左侧色条 */
.ai-lab__card::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  background: #5B7B7A;
  border-radius: 0 2px 2px 0;
}
.ai-lab__card--hot::before { background: #B85C38; }
.ai-lab__card--new::before { background: #5B7B7A; }
.ai-lab__card--recommended::before { background: #C89B3C; }

.ai-lab__card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
.ai-lab__card-category {
  font-size: 11px;
  font-weight: 600;
  padding: 2px 10px;
  border-radius: 8px;
}
.ai-lab__card-category--blue { background: #E3F2FD; color: #1565C0; }
.ai-lab__card-category--green { background: #E8F5E9; color: #2E7D32; }
.ai-lab__card-category--orange { background: #FFF3E0; color: #E65100; }
.ai-lab__card-category--purple { background: #F3E5F5; color: #7B1FA2; }
.ai-lab__card-category--gray { background: #F5F5F5; color: #616161; }
.ai-lab__card-type {
  font-size: 10px;
  padding: 2px 8px;
  border-radius: 6px;
  background: #F7F3EE;
  color: #7A6F62;
}

.ai-lab__card-title {
  font-size: 15px;
  font-weight: 700;
  color: #1a1a2e;
  line-height: 1.5;
  margin-bottom: 6px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.ai-lab__card-desc {
  font-size: 13px;
  color: #7A6F62;
  line-height: 1.6;
  margin-bottom: 10px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.ai-lab__card-tags { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 12px; }
.ai-lab__card-tag {
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 6px;
  background: #F0F4F8;
  color: #5B7B7A;
}
.ai-lab__card-footer { display: flex; align-items: center; gap: 12px; font-size: 11px; color: #9B8E7E; }
.ai-lab__card-meta { display: flex; align-items: center; gap: 3px; }
.ai-lab__card-time { margin-left: auto; }
/* 难度指示器 */
.ai-lab__card-level {
  position: absolute;
  top: 12px;
  right: 12px;
  display: flex;
  gap: 3px;
}
.ai-lab__level-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #E8E0D4;
}
.ai-lab__level-dot--filled { background: #5B7B7A; }

/* 卡片列表过渡动画 */
.card-list-enter-active { transition: all 0.4s ease-out; }
.card-list-leave-active { transition: all 0.3s ease-in; }
.card-list-enter-from { opacity: 0; transform: translateY(20px); }
.card-list-leave-to { opacity: 0; transform: scale(0.96); }
.card-list-move { transition: transform 0.3s ease; }

/* ===== 空状态 ===== */
.ai-lab__empty {
  text-align: center;
  padding: 60px 20px;
}
.ai-lab__empty-icon { font-size: 48px; margin-bottom: 12px; }
.ai-lab__empty-title { font-size: 16px; font-weight: 600; color: #3D3229; margin-bottom: 6px; }
.ai-lab__empty-desc { font-size: 13px; color: #9B8E7E; }

/* ===== 详情弹窗 ===== */
.ai-lab__detail { padding: 20px; max-height: 80vh; overflow-y: auto; }
.ai-lab__detail-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
.ai-lab__detail-cat {
  font-size: 12px;
  font-weight: 600;
  padding: 3px 12px;
  border-radius: 8px;
}
.ai-lab__detail-cat--blue { background: #E3F2FD; color: #1565C0; }
.ai-lab__detail-cat--green { background: #E8F5E9; color: #2E7D32; }
.ai-lab__detail-cat--orange { background: #FFF3E0; color: #E65100; }
.ai-lab__detail-cat--purple { background: #F3E5F5; color: #7B1FA2; }
.ai-lab__detail-cat--gray { background: #F5F5F5; color: #616161; }
.ai-lab__detail-title { font-size: 20px; font-weight: 700; color: #1a1a2e; line-height: 1.4; margin-bottom: 8px; }
.ai-lab__detail-meta { display: flex; gap: 16px; font-size: 12px; color: #9B8E7E; margin-bottom: 16px; }
.ai-lab__detail-content { font-size: 14px; color: #3D3229; line-height: 1.8; }
.ai-lab__detail-content h3 { font-size: 15px; color: #1a1a2e; margin: 16px 0 8px; }
.ai-lab__detail-content ul { padding-left: 18px; }
.ai-lab__detail-content li { margin-bottom: 4px; }
.ai-lab__detail-code { margin-top: 16px; }
.ai-lab__code-header { font-size: 13px; font-weight: 600; color: #3D3229; margin-bottom: 8px; }
.ai-lab__code-block {
  background: #1e1e2e;
  color: #abb2bf;
  padding: 14px;
  border-radius: 10px;
  font-size: 12px;
  line-height: 1.6;
  overflow-x: auto;
  white-space: pre-wrap;
  word-break: break-all;
}
.ai-lab__detail-actions { display: flex; gap: 10px; margin-top: 20px; padding-bottom: 10px; }
</style>
