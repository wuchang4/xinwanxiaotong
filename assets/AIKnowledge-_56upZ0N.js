import"./index-BzenL1IT.js";import{N as o,H as n,J as e,F as v,U as _,j as p,s as W,Z as J,S as f,L as y,T as Y,$ as K,y as u,K as s,B as x,r as d,f as X,A as E}from"./vue-vendor-DFZeBSCl.js";import{_ as q}from"./_plugin-vue_export-helper-DlAUqK2U.js";import{I as Z,B as Q,P as ee}from"./vant-vendor-DA0Aa-u1.js";const te={class:"ai-lab sub-page-content"},ae={class:"ai-lab__hero"},ie={class:"ai-lab__particles"},le={class:"ai-lab__hero-content"},se={class:"ai-lab__search-bar"},oe={class:"ai-lab__nav"},ne={class:"ai-lab__nav-scroll"},re=["onClick"],de={class:"ai-lab__nav-icon"},ce={class:"ai-lab__nav-name"},ue={class:"ai-lab__nav-count"},pe={class:"ai-lab__filters"},ve=["onClick"],_e={class:"hui-card ai-lab__timeline-card"},be={key:0,class:"ai-lab__timeline-body"},he=["onMouseenter"],me={class:"hui-card ai-lab__graph-card"},ge={class:"ai-lab__graph-canvas",ref:"graphCanvas"},fe=["onClick","onMouseenter"],ye={class:"ai-lab__graph-lines",viewBox:"0 0 200 200"},Ae=["x2","y2","stroke"],we={class:"ai-lab__list"},Ie=["onClick"],ke={class:"ai-lab__card-header"},Ce={class:"ai-lab__card-title"},Te={class:"ai-lab__card-desc"},xe={class:"ai-lab__card-tags"},Se={class:"ai-lab__card-footer"},Me={class:"ai-lab__card-meta"},Le={class:"ai-lab__card-meta"},Ee={class:"ai-lab__card-time"},Pe={class:"ai-lab__card-level"},Ge={key:0,class:"ai-lab__empty"},$e={key:0,class:"ai-lab__detail"},Oe={class:"ai-lab__detail-header"},De={class:"ai-lab__detail-title"},Be={class:"ai-lab__detail-meta"},Ne=["innerHTML"],ze={key:0,class:"ai-lab__detail-code"},Ve={class:"ai-lab__code-block"},je={class:"ai-lab__detail-actions"},Fe={__name:"AIKnowledge",setup(Re){const P=[{id:"all",name:"全部",icon:"🌐",count:48},{id:"ml",name:"机器学习",icon:"🧠",count:12},{id:"llm",name:"大语言模型",icon:"💬",count:10},{id:"cv",name:"计算机视觉",icon:"👁",count:8},{id:"frontend-ai",name:"AI×前端",icon:"⚡",count:10},{id:"tools",name:"工具与框架",icon:"🛠",count:8}],G=["入门","进阶","实战","原理","最新"],$=d([{id:1,category:"大语言模型",type:"article",level:"hot",title:"ChatGPT原理深度解析：从Transformer到对话系统",desc:"深入理解GPT架构的核心原理，包括自注意力机制、位置编码、RLHF训练流程等关键概念。",tags:["GPT","Transformer","NLP"],views:12580,likes:892,difficulty:3,readTime:15,content:`<h3>📌 核心概念</h3><p><b>Transformer架构</b>是现代大语言模型的基石。它通过<strong>自注意力机制(Self-Attention)</strong>让模型能够理解序列中任意两个位置之间的关系。</p>
<h3>🔑 关键技术点</h3><ul><li><b>多头注意力(Multi-Head Attention)</b>：并行计算多组注意力，捕获不同类型的关系</li><li><b>位置编码(Positional Encoding)</b>：为每个token添加位置信息</li><li><b>层归一化(Layer Normalization)</b>：稳定训练过程</li></ul>
<h3>💡 与前端的联系</h3><p>理解这些原理有助于你更好地使用AI编程助手（如Cursor、Copilot），以及构建基于LLM的前端应用。</p>`,codeExample:`// 前端调用OpenAI API示例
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
}`},{id:2,category:"大语言模型",type:"video",level:"new",title:"RAG检索增强生成：让AI拥有外部知识库",desc:"RAG技术如何解决大模型的幻觉问题？向量数据库+Embedding的完整实践指南。",tags:["RAG","Vector DB","Embedding"],views:6890,likes:456,difficulty:2,readTime:12,content:'<h3>🎯 RAG是什么？</h3><p>RAG(Retrieval-Augmented Generation)是一种将<strong>检索</strong>与<strong>生成</strong>结合的技术范式。</p><ul><li><b>问题</b>：大模型可能产生"幻觉"，即编造不存在的信息</li><li><b>解决方案</b>：先从知识库中检索相关文档，再让LLM基于文档回答</li></ul><h3>🏗️ 架构流程</h3><p>用户提问 → 向量检索 → 获取上下文 → LLM生成回答 → 返回结果</p>',codeExample:`// 使用LangChain.js实现简单RAG
import { OpenAI } from 'langchain/llms/openai'
import { MemoryVectorStore } from 'langchain/vectorstores/memory'
import { OpenAIEmbeddings } from 'langchain/embeddings/openai'

const vectorStore = await MemoryVectorStore.fromDocuments(
  docs,
  new OpenAIEmbeddings()
)
const results = await vectorStore.similaritySearch(query, 3)`},{id:3,category:"大语言模型",type:"article",level:"hot",title:"Prompt Engineering完全指南：写出高质量提示词的艺术",desc:"从零基础到高级技巧，掌握与AI高效沟通的方法论。",tags:["Prompt","工程化","最佳实践"],views:15670,likes:1234,difficulty:1,readTime:18,content:"<h3>✨ Prompt设计原则</h3><ol><li><b>明确角色</b>：告诉AI它是什么身份</li><li><b>具体指令</b>：避免模糊描述，给出明确步骤</li><li><b>提供示例</b>：Few-shot learning效果显著优于zero-shot</li><li><b>约束输出</b>：指定格式、长度、风格</li></ol><h3>🎨 高级技巧</h3><p>Chain-of-Thought(思维链)：引导AI逐步推理；Self-Consistency：多次采样取多数投票。</p>"},{id:4,category:"机器学习",type:"course",level:"recommended",title:"神经网络入门：用纯JavaScript实现一个感知机",desc:"不依赖任何ML框架，从数学原理出发，手写一个可运行的前端神经网络。",tags:["Neural Network","JS","手写实现"],views:9876,likes:789,difficulty:2,readTime:20,content:"<h3>🧮 数学基础</h3><p>感知机(Perceptron)是最简单的神经网络单元：</p><pre>y = σ(w₁x₁ + w₂x₂ + ... + b)</pre><p>其中σ是激活函数(Sigmoid/ReLU)，w是权重，b是偏置。</p><h3>⚡ 前端实现优势</h3><p>用JS实现神经网络可以：<br/>• 在浏览器中实时可视化训练过程<br/>• 结合Canvas/WebGL绘制决策边界<br/>• 无需Python环境即可学习和实验</p>",codeExample:`// 纯JS实现的简单感知机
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
}`},{id:5,category:"机器学习",type:"article",level:"normal",title:'梯度下降算法可视化：理解AI如何"学习"',desc:"通过交互式动画理解梯度下降的工作原理，直观感受损失函数的优化过程。",tags:["梯度下降","优化算法","可视化"],views:5678,likes:423,difficulty:2,readTime:14,content:'<h3>📉 什么是梯度下降？</h3><p>想象你在山上迷路了，想走到山谷最低点。梯度下降就是：</p><ol><li>看脚下坡度最陡的方向（计算梯度）</li><li>往反方向迈一小步（更新参数）</li><li>重复直到到达底部（收敛）</li></ol><h3>🔄 变体对比</h3><table style="width:100%;border-collapse:collapse;font-size:13px;"><tr style="background:#f5f5f5;"><th>算法</th><th>特点</th></tr><tr><td>SGD</td><td>每次用一个样本，快但震荡</td></tr><tr><td>Adam</td><td>自适应学习率，最常用</td></tr><tr><td>Momentum</td><td>带惯性，加速收敛</td></tr></table>'},{id:6,category:"机器学习",type:"case",level:"hot",title:"案例：用TensorFlow.js在浏览器中训练图像分类模型",desc:"完整实战教程：从数据准备、模型训练到前端部署的全流程。",tags:["TF.js","图像分类","浏览器ML"],views:11234,likes:867,difficulty:3,readTime:25,content:"<h3>🎯 项目目标</h3><p>在浏览器中训练一个CNN模型，能够识别手写数字(0-9)，全程无需后端服务器！</p><h3>📦 技术栈</h3><ul><li><b>TensorFlow.js</b>：Google推出的浏览器端ML框架</li><li><b>Canvas API</b>：用于绘制和获取图像数据</li><li><b>Web Workers</b>：后台训练不阻塞UI</li></ul>"},{id:7,category:"计算机视觉",type:"article",level:"new",title:"YOLO目标检测原理：实时检测的魔法",desc:"YOLO系列如何做到毫秒级检测？从v1到v8的技术演进全解析。",tags:["YOLO","目标检测","实时"],views:8901,likes:654,difficulty:3,readTime:16,content:"<h3>🎯 YOLO核心思想</h3><p>You Only Look Once — 只需一次前向传播即可完成检测：</p><ol><li>将图像划分为S×S网格</li><li>每个网格预测B个边界框和置信度</li><li>同时预测C个类别的概率</li></ol><h3>📊 版本演进</h3><p>v1→v2(BatchNorm)→v3(Darknet53)→v4(CSP)→v5(PANet)→v8(YOLOv8/Ultralytics)</p>"},{id:8,category:"计算机视觉",type:"tutorial",level:"normal",title:"前端图像处理：Canvas实现人脸检测与滤镜效果",desc:"使用face-api.js在浏览器中实现实时人脸检测，并添加趣味滤镜。",tags:["face-api","Canvas","滤镜"],views:7654,likes:543,difficulty:2,readTime:15,content:"<h3>📸 face-api.js简介</h3><p>基于TensorFlow.js的人脸检测库，支持：</p><ul><li>人脸检测(Face Detection)</li><li> landmark定位(68个关键点)</li><li>表情识别(Emotion Recognition)</li><li>年龄/性别估计</li></ul>",codeExample:`// 浏览器端人脸检测示例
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
}, 100)`},{id:9,category:"AI×前端",type:"article",level:"hot",title:"Vite AI：下一代AI驱动的前端构建工具",desc:"AI如何融入前端工程化？从智能代码补全到自动化测试生成的全景图。",tags:["Vite","AI工具","工程化"],views:13456,likes:1089,difficulty:2,readTime:12,content:'<h3>🚀 AI正在重塑前端开发工作流</h3><table style="width:100%;font-size:13px;border-collapse:collapse;margin:12px 0;"><tr style="background:#e8f5e9;"><th>场景</th><th>传统方式</th><th>AI辅助</th></tr><tr><td>写组件</td><td>手动编码</td><td>Copilot/Cursor自动生成</td></tr><tr><td>写样式</td><td>CSS手写</td><td>v0.dev文字转UI</td></tr><tr><td>写测试</td><td>手动编写</td><td>AI根据代码自动生成</td></tr><tr><td>Debug</td><td>console.log</td><td>AI分析错误给出修复建议</td></tr><tr><td>文档</td><td>手动维护</td><td>AI自动生成API文档</td></tr></table>'},{id:10,category:"AI×前端",type:"tutorial",level:"recommended",title:"实战：用Vue3 + LangChain.js搭建AI对话组件",desc:"从零开始构建一个支持流式输出的AI聊天组件，集成到Vue项目中。",tags:["Vue3","LangChain","SSE","流式输出"],views:10234,likes:876,difficulty:3,readTime:22,content:"<h3>🏗️ 架构设计</h3><p>前端(Vue3) → SSE(Server-Sent Events) → 后端(LLM API)</p><h3>🔑 核心技术点</h3><ul><li><b>SSE流式传输</b>：使用EventSource接收逐字返回</li><li><b>Markdown渲染</b>：使用marked.js渲染AI回复中的代码块</li><li><b>打字动画</b>：模拟打字效果的微交互</li><li><b>消息持久化</b>：localStorage存储对话历史</li></ul>",codeExample:`// Vue3 SSE流式请求Hook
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
}`},{id:11,category:"AI×前端",type:"case",level:"hot",title:"AIGC在前端的落地：AI生成图片/文本/代码的实际应用",desc:"Stable Diffusion API接入、AI文案生成、AI代码审查等前沿实践。",tags:["AIGC","Stable Diffusion","实际应用"],views:14567,likes:1234,difficulty:2,readTime:18,content:`<h3>🎨 AIGC应用场景</h3><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0;">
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
</div>`},{id:12,category:"AI×前端",type:"article",level:"new",title:"智能表单：用ML提升用户体验的5种方式",desc:"智能输入提示、自动纠错、字段预填——让表单不再枯燥。",tags:["表单","UX","智能化"],views:6789,likes:456,difficulty:1,readTime:10,content:"<h3>💡 五种AI增强表单体验的方式</h3><ol><li><b>智能地址补全</b>：输入部分地址后自动联想完整地址</li><li><b>输入纠错</b>：检测拼写错误并提示修正</li><li><b>字段联动</b>：选择城市后自动填充区号/邮编</li><li><b>风险检测</b>：实时检测异常输入（如信用卡号格式错误）</li><li><b>个性化默认值</b>：根据历史行为预填常用选项</li></ol>"},{id:13,category:"工具与框架",type:"comparison",level:"recommended",title:"2025年前端AI开发工具横评：Cursor vs Copilot vs Windsurf",desc:"三大AI编程助手的详细对比，帮你选择最适合的工具。",tags:["Cursor","Copilot","Windsurf","对比"],views:18901,likes:1567,difficulty:1,readTime:14,content:'<h3>🔧 三大工具对比</h3><table style="width:100%;font-size:12px;border-collapse:collapse;margin:12px 0;"><tr style="background:#37474f;color:#fff;"><th>特性</th><th>Cursor</th><th>Copilot</th><th>Windsurf</th></tr><tr><td>价格</td><td>$20/月</td><td>$10/月</td><td>$15/月</td></tr><tr><td>IDE集成</td><td>独立IDE</td><td>VSCode插件</td><td>VSCode插件</td></tr><tr><td>上下文窗口</td><td>超大</td><td>有限</td><td>大</td></tr><tr><td>Agent能力</td><td>强(Cursor Tab)</td><td>弱</td><td>强(Cascade)</td></tr><tr><td>离线使用</td><td>支持</td><td>支持</td><td>有限</td></tr></table>'},{id:14,category:"工具与框架",type:"article",level:"normal",title:"Hugging Face Transformers.js：浏览器中运行开源大模型",desc:"无需GPU，直接在浏览器中加载和运行BERT、Whisper等开源模型。",tags:["HuggingFace","Transformers.js","ONNX"],views:5432,likes:389,difficulty:2,readTime:16,content:"<h3>🤗 Transformers.js 是什么？</h3><p>HuggingFace推出的JavaScript版本Transformers库，让你能在浏览器中运行各种开源模型：</p><ul><li>NLP：BERT情感分析、文本分类、命名实体识别</li><li>语音：Whisper语音识别</li><li>CV：图像分类、目标检测</li><li>多模态：图像描述生成</li></ul>",codeExample:`// 浏览器中使用Transformers.js
import { pipeline } from '@xenova/transformers'

// 创建情感分析pipeline
const classifier = await pipeline('sentiment-analysis', 'Xenova/distilbert-base-uncased-finetuned-sst-2-english')

const result = await classifier('I love building web applications!')
console.log(result)
// [{ label: 'POSITIVE', score: 0.9998 }]`}]),O=d([{year:"2017",title:"Transformer诞生",desc:"Google发表《Attention Is All You Need》"},{year:"2018",title:"BERT/GPT-1",desc:"预训练模型时代开启"},{year:"2020",title:"GPT-3",desc:"1750亿参数震惊业界"},{year:"2022",title:"ChatGPT发布",desc:"AI对话进入大众视野"},{year:"2023",title:"GPT-4/Claude",desc:"多模态能力涌现"},{year:"2024",title:"前端AI元年",desc:"v0.dev/Cursor/AI Component爆发"},{year:"2025",title:"Agentic Frontend",desc:"AI Agent自主完成前端任务"}]),S=d([{label:"NLP",topic:"自然语言处理",angle:-60,dist:72},{label:"CV",topic:"计算机视觉",angle:0,dist:75},{label:"ML",topic:"机器学习",angle:60,dist:70},{label:"LLM",topic:"大语言模型",angle:120,dist:73},{label:"RAG",topic:"检索增强",angle:180,dist:71},{label:"AIGC",topic:"内容生成",angle:240,dist:74},{label:"Agent",topic:"智能代理",angle:300,dist:69}]),b=d(""),A=d("all"),h=d([]),w=d(!0),I=d(!1),c=d(null),g=d(null),k=d(!1),C=d(null),M=X(()=>{let i=$.value;if(A.value!=="all"){const t={ml:"机器学习",llm:"大语言模型",cv:"计算机视觉","frontend-ai":"AI×前端",tools:"工具与框架"};i=i.filter(r=>r.category===t[A.value])}if(h.value.length>0&&(i=i.filter(t=>h.value.some(r=>t.tags.some(m=>m.includes(r))))),b.value.trim()){const t=b.value.toLowerCase();i=i.filter(r=>r.title.toLowerCase().includes(t)||r.desc.toLowerCase().includes(t)||r.tags.some(m=>m.toLowerCase().includes(t))||r.category.toLowerCase().includes(t))}return i});function D(i){const t=2+Math.random()*4;return{width:`${t}px`,height:`${t}px`,left:`${Math.random()*100}%`,top:`${Math.random()*100}%`,animationDelay:`${Math.random()*3}s`,animationDuration:`${3+Math.random()*4}s`}}function B(i){A.value=i}function N(i){const t=h.value.indexOf(i);t>=0?h.value.splice(t,1):h.value.push(i)}function z(){}function V(){b.value=""}function L(i){return{大语言模型:"blue",机器学习:"green",计算机视觉:"orange","AI×前端":"purple",工具与框架:"gray"}[i]||"blue"}function j(i){return{article:"📄 文章",video:"🎬 视频",course:"📚 课程",case:"💼 案例",tutorial:"🛠 教程",comparison:"⚖️ 对比"}[i]||i}function F(i){c.value=i,I.value=!0}function R(i){b.value=i}function H(i){if(!i)return"";const t=document.createElement("div");return t.textContent=i,i.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,"").replace(/on\w+\s*=\s*"[^"]*"/gi,"").replace(/on\w+\s*=\s*'[^']*'/gi,"").replace(/javascript:/gi,"").replace(/vbscript:/gi,"").replace(/data:\s*text\/html/gi,"")}return(i,t)=>{const r=Z,m=Q,U=ee;return o(),n("div",te,[e("div",ae,[e("div",ie,[(o(),n(v,null,_(12,a=>e("span",{key:a,class:"ai-lab__particle",style:E(D())},null,4)),64))]),e("div",le,[t[8]||(t[8]=e("div",{class:"ai-lab__badge"},"🤖 AI × Frontend",-1)),t[9]||(t[9]=e("h1",{class:"ai-lab__title"},"AI前端实验室",-1)),t[10]||(t[10]=e("p",{class:"ai-lab__subtitle"},"探索人工智能如何重塑前端开发的未来",-1)),e("div",se,[p(r,{name:"search",size:"18",color:"#9B8E7E"}),W(e("input",{"onUpdate:modelValue":t[0]||(t[0]=a=>b.value=a),class:"ai-lab__search-input",placeholder:"搜索AI知识...（如：神经网络、React AI、ChatGPT）",onInput:z},null,544),[[J,b.value]]),b.value?(o(),n("span",{key:0,class:"ai-lab__search-clear",onClick:V},"✕")):f("",!0)])])]),e("div",oe,[e("div",ne,[(o(),n(v,null,_(P,a=>e("div",{key:a.id,class:u(["ai-lab__nav-item",{"ai-lab__nav-item--active":A.value===a.id}]),onClick:l=>B(a.id)},[e("span",de,s(a.icon),1),e("span",ce,s(a.name),1),e("span",ue,s(a.count)+"篇",1)],10,re)),64))])]),e("div",pe,[(o(),n(v,null,_(G,a=>e("span",{key:a,class:u(["ai-lab__filter-tag",{"ai-lab__filter-tag--active":h.value.includes(a)}]),onClick:l=>N(a)},s(a),11,ve)),64))]),e("div",_e,[e("div",{class:"ai-lab__timeline-header",onClick:t[1]||(t[1]=a=>w.value=!w.value)},[t[11]||(t[11]=e("span",null,"📅 AI发展时间线",-1)),p(r,{name:w.value?"arrow-up":"arrow-down",size:"16",color:"#5B7B7A"},null,8,["name"])]),p(Y,{name:"slide"},{default:y(()=>[w.value?(o(),n("div",be,[(o(!0),n(v,null,_(O.value,(a,l)=>(o(),n("div",{key:l,class:"ai-lab__timeline-event",onMouseenter:T=>g.value=l,onMouseleave:t[2]||(t[2]=T=>g.value=null)},[e("div",{class:u(["ai-lab__timeline-dot",{"ai-lab__timeline-dot--active":g.value===l}])},null,2),e("div",{class:u(["ai-lab__timeline-year",{"ai-lab__timeline-year--active":g.value===l}])},s(a.year),3),e("div",{class:u(["ai-lab__timeline-text",{"ai-lab__timeline-text--active":g.value===l}])},[e("strong",null,s(a.title),1),e("p",null,s(a.desc),1)],2)],40,he))),128))])):f("",!0)]),_:1})]),e("div",me,[t[13]||(t[13]=e("div",{class:"ai-lab__graph-header"},"🧠 AI知识图谱",-1)),e("div",ge,[e("div",{class:"ai-lab__graph-center",onMouseenter:t[3]||(t[3]=a=>k.value=!0),onMouseleave:t[4]||(t[4]=a=>k.value=!1)},[...t[12]||(t[12]=[e("span",null,"AI",-1)])],32),(o(!0),n(v,null,_(S.value,(a,l)=>(o(),n("div",{key:l,class:u(["ai-lab__graph-node",`ai-lab__graph-node--${l}`,{"ai-lab__graph-node--active":C.value===l||k.value}]),style:E({"--angle":a.angle,"--dist":a.dist}),onClick:T=>R(a.topic),onMouseenter:T=>C.value=l,onMouseleave:t[5]||(t[5]=T=>C.value=null)},s(a.label),47,fe))),128)),(o(),n("svg",ye,[(o(!0),n(v,null,_(S.value,(a,l)=>(o(),n("line",{key:"line"+l,x1:"100",y1:"100",x2:100+Math.cos(a.angle*Math.PI/180)*a.dist,y2:100+Math.sin(a.angle*Math.PI/180)*a.dist,stroke:C.value===l||k.value?"#5B7B7A":"#E8E0D4","stroke-width":"1.5","stroke-dasharray":"4,2"},null,8,Ae))),128))]))],512)]),e("div",we,[p(K,{name:"card-list",tag:"div",class:"ai-lab__cards"},{default:y(()=>[(o(!0),n(v,null,_(M.value,a=>(o(),n("div",{key:a.id,class:u(["hui-card","ai-lab__card",`ai-lab__card--${a.level}`]),onClick:l=>F(a)},[e("div",ke,[e("span",{class:u(["ai-lab__card-category",`ai-lab__card-category--${L(a.category)}`])},s(a.category),3),e("span",{class:u(["ai-lab__card-type",`ai-lab__card-type--${a.type}`])},s(j(a.type)),3)]),e("h3",Ce,s(a.title),1),e("p",Te,s(a.desc),1),e("div",xe,[(o(!0),n(v,null,_(a.tags.slice(0,3),l=>(o(),n("span",{key:l,class:"ai-lab__card-tag"},s(l),1))),128))]),e("div",Se,[e("span",Me,[p(r,{name:"eye-o",size:"12"}),x(" "+s(a.views),1)]),e("span",Le,[p(r,{name:"like-o",size:"12"}),x(" "+s(a.likes),1)]),e("span",Ee,s(a.readTime)+"分钟阅读",1)]),e("div",Pe,[(o(),n(v,null,_(3,l=>e("span",{key:l,class:u(["ai-lab__level-dot",{"ai-lab__level-dot--filled":l<=a.difficulty}])},null,2)),64))])],10,Ie))),128))]),_:1}),M.value.length===0?(o(),n("div",Ge,[...t[14]||(t[14]=[e("div",{class:"ai-lab__empty-icon"},"🔍",-1),e("div",{class:"ai-lab__empty-title"},"未找到相关知识",-1),e("div",{class:"ai-lab__empty-desc"},"试试其他关键词或切换分类",-1)])])):f("",!0)]),p(U,{show:I.value,"onUpdate:show":t[7]||(t[7]=a=>I.value=a),position:"bottom",round:"",style:{maxHeight:"85%"}},{default:y(()=>[c.value?(o(),n("div",$e,[e("div",Oe,[e("span",{class:u(["ai-lab__detail-cat",`ai-lab__detail-cat--${L(c.value.category)}`])},s(c.value.category),3),p(r,{name:"cross",size:"20",color:"#9B8E7E",onClick:t[6]||(t[6]=a=>I.value=!1)})]),e("h2",De,s(c.value.title),1),e("div",Be,[e("span",null,"👁 "+s(c.value.views)+" 阅读",1),e("span",null,"❤️ "+s(c.value.likes)+" 点赞",1),e("span",null,"⏱ "+s(c.value.readTime)+" 分钟",1)]),e("div",{class:"ai-lab__detail-content",innerHTML:H(c.value.content)},null,8,Ne),c.value.codeExample?(o(),n("div",ze,[t[15]||(t[15]=e("div",{class:"ai-lab__code-header"},"💻 代码示例",-1)),e("pre",Ve,[e("code",null,s(c.value.codeExample),1)])])):f("",!0),e("div",je,[p(m,{round:"",type:"primary",icon:"like-o"},{default:y(()=>[...t[16]||(t[16]=[x("收藏",-1)])]),_:1}),p(m,{round:"",plain:"",icon:"share-o"},{default:y(()=>[...t[17]||(t[17]=[x("分享",-1)])]),_:1})])])):f("",!0)]),_:1},8,["show"])])}}},Ye=q(Fe,[["__scopeId","data-v-c3f9bb13"]]);export{Ye as default};
