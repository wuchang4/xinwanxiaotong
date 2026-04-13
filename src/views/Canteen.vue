<!-- 皖校通 - 营造小匠 AI助手 -->
<!-- 功能：古建知识问答、拍照识古建、智能对话 -->
<template>
  <div class="ai-assistant sub-page-content">
    <!-- 顶部 -->
    <div class="ai-assistant__header hui-gradient-header">
      <van-nav-bar title="营造小匠 AI助手" left-arrow @click-left="$router.back()" background="transparent" />
      <div class="ai-assistant__header-desc">拍照识古建 · 古建知识问答 · 个性化推荐</div>
    </div>

    <!-- 功能入口 -->
    <div class="ai-assistant__quick-bar">
      <div class="ai-assistant__quick-item" @click="onQuickAction('photo')" :disabled="isLoading">
        <div class="ai-assistant__quick-icon" style="background:rgba(200,155,60,0.1)">
          <van-icon name="photograph" size="20" color="#C89B3C" />
        </div>
        <span>拍照识古建</span>
      </div>
      <div class="ai-assistant__quick-item" @click="onQuickAction('knowledge')" :disabled="isLoading">
        <div class="ai-assistant__quick-icon" style="background:rgba(91,123,122,0.1)">
          <van-icon name="search" size="20" color="#5B7B7A" />
        </div>
        <span>古建百科</span>
      </div>
      <div class="ai-assistant__quick-item" @click="onQuickAction('quiz')" :disabled="isLoading">
        <div class="ai-assistant__quick-icon" style="background:rgba(184,92,56,0.1)">
          <van-icon name="edit" size="20" color="#B85C38" />
        </div>
        <span>营造问答</span>
      </div>
      <div class="ai-assistant__quick-item" @click="onQuickAction('recipe')" :disabled="isLoading">
        <div class="ai-assistant__quick-icon" style="background:rgba(107,143,160,0.1)">
          <van-icon name="like-o" size="20" color="#6B8FA0" />
        </div>
        <span>AI菜谱</span>
      </div>
    </div>

    <!-- 对话区域 -->
    <div class="ai-assistant__chat" ref="chatContainer">
      <!-- 欢迎消息 -->
      <div v-if="messages.length === 0" class="ai-assistant__welcome">
        <div class="ai-assistant__welcome-icon">🏛️</div>
        <div class="ai-assistant__welcome-title">你好，我是营造小匠</div>
        <div class="ai-assistant__welcome-desc">我可以帮你识别古建筑、解答古建知识、推荐营养食谱，快来试试吧！</div>
        <div class="ai-assistant__suggest-list">
          <div v-for="s in suggestions" :key="s.text" class="ai-assistant__suggest" @click="sendMessage(s.text)" :disabled="isLoading">
            <van-icon :name="s.icon" size="14" :color="s.color" />
            <span>{{ s.text }}</span>
          </div>
        </div>
      </div>

      <!-- 消息列表 -->
      <div v-for="(msg, i) in messages" :key="i" :class="['ai-assistant__msg', `ai-assistant__msg--${msg.role}`]">
        <!-- AI消息 -->
        <template v-if="msg.role === 'ai'">
          <div class="ai-assistant__msg-avatar ai-assistant__msg-avatar--ai">匠</div>
          <div class="ai-assistant__msg-bubble ai-assistant__msg-bubble--ai">
            <div v-if="msg.type === 'text'" class="ai-assistant__msg-text" v-html="msg.content"></div>
            <div v-else-if="msg.type === 'image'" class="ai-assistant__msg-image-result">
              <img :src="msg.image" class="ai-assistant__msg-photo" />
              <div class="ai-assistant__msg-text" v-html="msg.content"></div>
            </div>
            <div v-else-if="msg.type === 'quiz'" class="ai-assistant__msg-quiz">
              <div class="ai-assistant__quiz-question">{{ msg.question }}</div>
              <div v-for="(opt, oi) in msg.options" :key="oi"
                :class="['ai-assistant__quiz-option', { 'ai-assistant__quiz-option--selected': msg.selected === oi, 'ai-assistant__quiz-option--correct': msg.answered && oi === msg.correct, 'ai-assistant__quiz-option--wrong': msg.answered && msg.selected === oi && oi !== msg.correct }]"
                @click="onQuizAnswer(i, oi)" :disabled="msg.answered || isLoading">
                <span class="ai-assistant__quiz-label">{{ ['A','B','C','D'][oi] }}</span>
                <span>{{ opt }}</span>
              </div>
            </div>
            <div v-else-if="msg.type === 'error'" class="ai-assistant__msg-error">
              <van-icon name="cross-circle" size="16" color="#B85C38" />
              <span>{{ msg.content }}</span>
              <van-button size="small" type="danger" text @click="retryLastAction" style="margin-left: 8px;">重试</van-button>
            </div>
          </div>
        </template>
        <!-- 用户消息 -->
        <template v-else>
          <div class="ai-assistant__msg-bubble ai-assistant__msg-bubble--user">{{ msg.content }}</div>
          <div class="ai-assistant__msg-avatar ai-assistant__msg-avatar--user">{{ userInitial }}</div>
        </template>
      </div>

      <!-- AI正在输入 -->
      <div v-if="aiTyping" class="ai-assistant__msg ai-assistant__msg--ai">
        <div class="ai-assistant__msg-avatar ai-assistant__msg-avatar--ai">匠</div>
        <div class="ai-assistant__msg-bubble ai-assistant__msg-bubble--ai">
          <div class="ai-assistant__typing">
            <span></span><span></span><span></span>
          </div>
        </div>
      </div>

      <!-- 全局错误提示 -->
      <van-toast v-model:show="errorToast.show" type="fail" message="{{ errorToast.message }}" :duration="3000" />
    </div>

    <!-- 输入区域 -->
    <div class="ai-assistant__input-bar">
      <input
        v-model="inputText"
        class="ai-assistant__input"
        placeholder="问我任何关于古建筑的问题..."
        @keyup.enter="sendMessage(inputText)"
        :disabled="isLoading"
      />
      <van-button round type="primary" size="small" icon="photograph" @click="onPhotoUpload" :disabled="isLoading" style="flex-shrink:0" />
      <van-button round type="primary" size="small" icon="guide-o" @click="sendMessage(inputText)" :disabled="!inputText.trim() || isLoading" style="flex-shrink:0" />
      <input ref="photoInput" type="file" accept="image/*" capture="environment" style="display:none" @change="onPhotoSelected" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, nextTick, onMounted, onUnmounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { showToast, Toast } from 'vant'
import { aiAPI } from '@/utils/api'

const authStore = useAuthStore()
const userInitial = computed(() => authStore.user?.name?.charAt(0) || '我')

// 对话消息列表
const messages = ref([])
const inputText = ref('')
const aiTyping = ref(false)
const chatContainer = ref(null)
const photoInput = ref(null)
const isLoading = ref(false)
const errorToast = ref({ show: false, message: '' })
const lastAction = ref(null) // 用于重试功能

// 推荐建议
const suggestions = [
  { text: '马头墙有什么特点？', icon: 'shop-o', color: '#C89B3C' },
  { text: '徽派建筑的特色', icon: 'medal-o', color: '#5B7B7A' },
  { text: '斗拱结构原理', icon: 'setting-o', color: '#B85C38' },
  { text: '推荐减脂食谱', icon: 'like-o', color: '#6B8FA0' },
]

// ============ 古建知识库 ============
const knowledgeBase = {
  '马头墙': `<b>马头墙</b>，又称"封火墙"，是徽派建筑最具标志性的元素之一。

🏛️ <b>核心特征：</b>
• 阶梯式跌落造型，形似马头昂首
• 白墙黛瓦，黑白分明，极具视觉冲击力
• 墙顶覆以黛瓦，墙脊用青砖砌筑

🔥 <b>实用功能：</b>
• 防火隔断：相邻建筑间防止火势蔓延
• 防风稳固：高墙抵御山谷强风
• 防盗安全：高墙封闭，仅开小窗

📐 <b>文化寓意：</b>
• "马头"朝向寓意"一马当先"
• 阶梯级数代表家族地位（三叠、五叠不等）
• 体现"肥水不流外人田"的风水理念`,

  '徽派建筑': `<b>徽派建筑</b>是中国古建筑最重要的流派之一，发源于古徽州（今安徽黄山市一带）。

🏛️ <b>三大特征：</b>
• <b>粉墙黛瓦</b>：白色外墙配黑色瓦片，如水墨画
• <b>马头墙</b>：阶梯式封火墙，防火又美观
• <b>三雕艺术</b>：木雕、石雕、砖雕，精美绝伦

🏠 <b>建筑格局：</b>
• 四水归堂：天井收集雨水，寓意聚财
• 前店后坊：商业与居住结合
• 左右对称：中轴布局，尊卑有序

📜 <b>历史地位：</b>
• 明清时期影响遍及江南
• 被誉为"中国古建筑最重要的流派"
• 2008年列入国家级非物质文化遗产`,

  '斗拱': `<b>斗拱</b>是中国古建筑特有的结构构件，被誉为"古建筑的灵魂"。

🔧 <b>结构原理：</b>
• 斗：方形木块，承托上方荷载
• 拱：弓形短木，向外悬挑延伸
• 层层叠加，将屋顶荷载传递给柱子

📐 <b>力学智慧：</b>
• 榫卯连接，不用一钉一铆
• 柔性结构，抗震性能卓越
• 悬挑出檐，保护墙体免受雨水侵蚀

🏛️ <b>等级象征：</b>
• 斗拱层数越多，建筑等级越高
• 故宫太和殿使用七踩三翘斗拱
• 徽派建筑多用简洁的一斗三升

💡 <b>现代意义：</b>
• 2010年上海世博会中国馆"东方之冠"灵感来源
• 体现中国"以柔克刚"的哲学思想`,

  '榫卯': `<b>榫卯结构</b>是中国古代木构建筑的核心技术，不用一钉一铆即可牢固连接。

🔧 <b>基本原理：</b>
• 凸出部分为"榫"（笋），凹入部分为"卯"（眼）
• 榫插入卯中，靠摩擦力和重力固定
• 常见类型：燕尾榫、格角榫、楔钉榫

🏛️ <b>建筑应用：</b>
• 柱与梁的连接
• 斗拱的层层叠加
• 家具的精密组装

🌍 <b>世界影响：</b>
• 应县木塔（67米高）全榫卯结构，屹立千年
• 日本奈良建筑深受中国榫卯技术影响
• 现代建筑仍在借鉴其柔性抗震理念`,

  '天井': `<b>天井</b>是徽派建筑的核心空间，被誉为"四水归堂"。

🏠 <b>空间特征：</b>
• 位于建筑中央，上通天下接地
• 四周房间围绕天井布局
• 面积虽小，却是整栋建筑的"呼吸口"

💧 <b>四水归堂：</b>
• 屋面雨水向内收集于天井
• 寓意"肥水不流外人田"
• 雨水沿檐口滴落，形成"四水归堂"景观

🌬️ <b>生态功能：</b>
• 自然采光：阳光从天井射入室内
• 自然通风：热空气上升，形成烟囱效应
• 调节微气候：夏季降温，冬季保暖`,

  '三雕': `<b>徽州三雕</b>——木雕、石雕、砖雕，是徽派建筑的装饰艺术精华。

🪵 <b>木雕：</b>
• 主要装饰于梁枋、斗拱、门窗
• 题材：人物故事、花鸟鱼虫、吉祥图案
• 技法：浮雕、透雕、圆雕结合

🪨 <b>石雕：</b>
• 主要装饰于祠堂牌坊、抱鼓石、石栏
• 题材：龙凤呈祥、麒麟送子、松鹤延年
• 特点：线条流畅，层次丰富

🧱 <b>砖雕：</b>
• 主要装饰于门楼、门罩、屋脊
• 题材：福禄寿喜、八仙过海、渔樵耕读
• 技法：从浅浮雕到深浮雕再到透雕`,

  '牌坊': `<b>牌坊</b>是徽州文化的标志性建筑，徽州素有"牌坊之乡"美誉。

🏛️ <b>类型划分：</b>
• <b>功名坊</b>：表彰科举功名
• <b>忠孝坊</b>：旌表忠臣孝子
• <b>贞节坊</b>：褒奖节妇烈女
• <b>百岁坊</b>：庆贺高寿老人

📐 <b>建筑特色：</b>
• 以青石或茶源石建造
• 柱、梁、枋、楼阁式结构
• 雕刻精美，集三雕艺术之大成

🌟 <b>著名牌坊群：</b>
• 歙县棠樾牌坊群（7座连排）
• 黟县西递胡文光刺史坊
• 徽州府衙前的许国石坊（八角牌坊）`,
}

// ============ 营造知识问答题库 ============
const quizBank = [
  { question: '马头墙最主要的功能是什么？', options: ['装饰美观', '防火隔断', '支撑屋顶', '通风采光'], correct: 1 },
  { question: '徽派建筑"四水归堂"中的"四水"指什么？', options: ['四条河流', '四面墙壁', '屋面雨水', '四种材料'], correct: 2 },
  { question: '斗拱结构中，"斗"的形状是什么？', options: ['圆形', '三角形', '方形', '菱形'], correct: 2 },
  { question: '榫卯结构中，凸出部分称为什么？', options: ['卯', '榫', '楔', '销'], correct: 1 },
  { question: '徽州三雕不包括以下哪项？', options: ['木雕', '石雕', '砖雕', '竹雕'], correct: 3 },
  { question: '应县木塔的高度约为多少米？', options: ['37米', '47米', '57米', '67米'], correct: 3 },
  { question: '天井在徽派建筑中的主要通风原理是？', options: ['机械通风', '烟囱效应', '穿堂风', '空调系统'], correct: 1 },
  { question: '许国石坊最独特之处是什么？', options: ['最高', '最宽', '八角形', '全木质'], correct: 2 },
]

// ============ AI菜谱数据 ============
const recipeData = {
  '减脂': `🥗 <b>减脂塑形食谱推荐</b>

🌅 早餐：燕麦粥(150g) + 水煮蛋2个 + 脱脂牛奶250ml
  热量约420千卡 | 蛋白质28g

☀️ 午餐：糙米饭(100g) + 清蒸鲈鱼(150g) + 西兰花(100g)
  热量约520千卡 | 蛋白质35g

🌙 晚餐：紫薯(100g) + 鸡胸肉沙拉(150g) + 番茄蛋汤
  热量约380千卡 | 蛋白质30g

📊 全天总热量：约1320千卡
蛋白质93g | 碳水145g | 脂肪35g
💡 建议配合每日30分钟有氧运动`,

  '增肌': `💪 <b>增肌增重食谱推荐</b>

🌅 早餐：全麦面包4片 + 牛奶500ml + 鸡蛋3个 + 花生酱
  热量约680千卡 | 蛋白质42g

☀️ 午餐：米饭(200g) + 红烧牛肉(200g) + 鸡蛋炒番茄
  热量约780千卡 | 蛋白质48g

🌙 晚餐：意面(150g) + 煎三文鱼(150g) + 蔬菜沙拉
  热量约650千卡 | 蛋白质38g

📊 全天总热量：约2110千卡
蛋白质128g | 碳水220g | 脂肪58g
💡 建议训练后30分钟内补充蛋白质`,

  '体测': `🏃 <b>体测达标营养方案</b>

🌅 早餐：杂粮粥 + 鸡蛋2个 + 香蕉1根 + 牛奶
  热量约520千卡 | 碳水65g

☀️ 午餐：米饭(150g) + 鸡胸肉(150g) + 菠菜 + 紫菜蛋汤
  热量约620千卡 | 蛋白质40g

🌙 晚餐：红薯(150g) + 清炒虾仁(100g) + 豆腐汤
  热量约450千卡 | 蛋白质32g

📊 全天总热量：约1590千卡
💡 跑步前2小时补充碳水，体测当天避免高脂饮食`,

  '健康': `🌿 <b>均衡健康饮食方案</b>

🌅 早餐：全麦吐司2片 + 牛油果半个 + 酸奶 + 坚果
  热量约450千卡 | 膳食纤维8g

☀️ 午餐：糙米饭(100g) + 清蒸鱼(100g) + 时蔬 + 菌菇汤
  热量约520千卡 | 蛋白质30g

🌙 晚餐：小米粥 + 素炒时蔬 + 豆制品 + 水果
  热量约380千卡 | 膳食纤维10g

📊 全天总热量：约1350千卡
💡 每日饮水2000ml以上，少油少盐，多蔬果`,
}

// ============ 核心逻辑 ============

// 发送消息
function sendMessage(text) {
  if (!text?.trim() || isLoading.value) return
  
  try {
    // 添加用户消息
    messages.value.push({ role: 'user', content: text.trim() })
    inputText.value = ''
    scrollToBottom()
    
    // 保存最后操作
    lastAction.value = { type: 'message', content: text.trim() }
    
    // AI回复
    generateAIReply(text.trim())
  } catch (error) {
    showError('发送消息失败，请重试')
    console.error('Send message error:', error)
  }
}

// 生成AI回复
async function generateAIReply(userText) {
  try {
    isLoading.value = true
    aiTyping.value = true
    scrollToBottom()

    // 模拟网络延迟
    await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 800))
    
    const reply = matchReply(userText)
    messages.value.push(reply)
    scrollToBottom()
  } catch (error) {
    messages.value.push({
      role: 'ai',
      type: 'error',
      content: '抱歉，我暂时无法回答，请稍后重试'
    })
    showError('AI回复失败，请重试')
    console.error('Generate AI reply error:', error)
  } finally {
    aiTyping.value = false
    isLoading.value = false
  }
}

// 匹配回复内容
function matchReply(text) {
  // 1. 古建知识匹配
  for (const [keyword, content] of Object.entries(knowledgeBase)) {
    if (text.includes(keyword)) {
      return { role: 'ai', type: 'text', content }
    }
  }

  // 2. 菜谱匹配
  for (const [keyword, content] of Object.entries(recipeData)) {
    if (text.includes(keyword) || text.includes('食谱') || text.includes('菜谱')) {
      return { role: 'ai', type: 'text', content }
    }
  }

  // 3. 问答请求
  if (text.includes('问答') || text.includes('考题') || text.includes('测试')) {
    return generateQuiz()
  }

  // 4. 通用关键词匹配
  if (text.includes('你好') || text.includes('嗨') || text.includes('hi')) {
    return { role: 'ai', type: 'text', content: '你好！我是营造小匠 🏛️\n\n我可以帮你：\n• 解答古建知识（马头墙、斗拱、榫卯等）\n• 拍照识别古建筑\n• 营造知识问答挑战\n• 推荐营养食谱\n\n试试问我一个古建问题吧！' }
  }

  if (text.includes('推荐') || text.includes('建议')) {
    return { role: 'ai', type: 'text', content: '🎯 <b>为你推荐以下内容：</b>\n\n1️⃣ <b>古建导览</b> — 校园内5座仿古建筑等你探索\n2️⃣ <b>营造问答</b> — 挑战8道古建知识题，赢取徽章\n3️⃣ <b>徽派建筑摄影大赛</b> — 正在报名中！\n4️⃣ <b>AI菜谱</b> — 根据你的目标定制营养方案\n\n点击上方快捷入口即可体验！' }
  }

  if (text.includes('徽州') || text.includes('安徽') || text.includes('黄山')) {
    return { role: 'ai', type: 'text', content: knowledgeBase['徽派建筑'] }
  }

  if (text.includes('木') || text.includes('雕') || text.includes('雕刻')) {
    return { role: 'ai', type: 'text', content: knowledgeBase['三雕'] }
  }

  // 5. 默认回复
  return { role: 'ai', type: 'text', content: `🤔 关于"${text}"，我目前还在学习中。\n\n你可以试试问我：\n• <b>马头墙</b>有什么特点？\n• <b>斗拱</b>结构原理是什么？\n• <b>榫卯</b>是怎么连接的？\n• <b>徽派建筑</b>有哪些特色？\n• 推荐减脂/增肌/体测<b>食谱</b>\n• 来一场营造<b>问答</b>挑战！` }
}

// 生成问答题
function generateQuiz() {
  try {
    const quiz = quizBank[Math.floor(Math.random() * quizBank.length)]
    return {
      role: 'ai',
      type: 'quiz',
      question: quiz.question,
      options: quiz.options,
      correct: quiz.correct,
      selected: null,
      answered: false,
    }
  } catch (error) {
    return {
      role: 'ai',
      type: 'error',
      content: '生成题目失败，请重试'
    }
  }
}

// 回答问答题
async function onQuizAnswer(msgIndex, optionIndex) {
  if (isLoading.value) return
  
  try {
    const msg = messages.value[msgIndex]
    if (!msg || msg.answered) return
    
    msg.selected = optionIndex
    msg.answered = true
    
    // 回答正确加分
    if (optionIndex === msg.correct) {
      const currentUser = JSON.parse(localStorage.getItem('wanxiaotong_current_user') || 'null')
      if (currentUser) {
        currentUser.points = (currentUser.points || 0) + 5
        localStorage.setItem('wanxiaotong_current_user', JSON.stringify(currentUser))
      }
      showToast('回答正确！+5积分 🎉')
    } else {
      showToast('回答错误，继续加油！')
    }
  } catch (error) {
    showError('提交答案失败，请重试')
    console.error('Quiz answer error:', error)
  }
}

// 快捷功能
function onQuickAction(action) {
  if (isLoading.value) return
  
  try {
    if (action === 'photo') {
      photoInput.value?.click()
    } else if (action === 'knowledge') {
      sendMessage('徽派建筑有哪些特色？')
    } else if (action === 'quiz') {
      messages.value.push({ role: 'user', content: '来一场营造知识问答！' })
      scrollToBottom()
      aiTyping.value = true
      scrollToBottom()
      
      lastAction.value = { type: 'quiz' }
      
      setTimeout(() => {
        aiTyping.value = false
        messages.value.push(generateQuiz())
        scrollToBottom()
      }, 600)
    } else if (action === 'recipe') {
      sendMessage('推荐减脂食谱')
    }
  } catch (error) {
    showError('操作失败，请重试')
    console.error('Quick action error:', error)
  }
}

// 拍照上传
function onPhotoUpload() {
  if (isLoading.value) return
  photoInput.value?.click()
}

function onPhotoSelected(e) {
  const file = e.target.files?.[0]
  if (!file) return
  
  try {
    // 验证文件大小（最大5MB）
    if (file.size > 5 * 1024 * 1024) {
      showError('图片大小不能超过5MB')
      return
    }
    
    // 验证文件类型
    if (!file.type.startsWith('image/')) {
      showError('请选择图片文件')
      return
    }
    
    const reader = new FileReader()
    reader.onload = (ev) => {
      const imageUrl = ev.target.result
      messages.value.push({ role: 'user', content: '帮我识别这座古建筑' })
      scrollToBottom()
      aiTyping.value = true
      scrollToBottom()
      
      lastAction.value = { type: 'photo', image: imageUrl }
      
      setTimeout(() => {
        aiTyping.value = false
        messages.value.push({
          role: 'ai',
          type: 'image',
          image: imageUrl,
          content: `🏛️ <b>AI识别结果</b>\n\n根据图像分析，这座建筑具有以下特征：\n\n• <b>风格</b>：徽派建筑风格\n• <b>特征元素</b>：白墙黛瓦、马头墙\n• <b>结构特点</b>：砖木结构，天井布局\n• <b>装饰艺术</b>：木雕窗棂、砖雕门楼\n\n💡 <b>知识拓展：</b>\n${knowledgeBase['徽派建筑']?.substring(0, 200)}...\n\n📸 识别置信度：87%\n⚠️ 以上为AI模拟识别结果，仅供参考`,
        })
        scrollToBottom()
      }, 1500)
    }
    reader.onerror = () => {
      showError('图片读取失败，请重试')
    }
    reader.readAsDataURL(file)
  } catch (error) {
    showError('图片处理失败，请重试')
    console.error('Photo selected error:', error)
  } finally {
    e.target.value = ''
  }
}

// 重试上次操作
function retryLastAction() {
  if (!lastAction.value || isLoading.value) return
  
  const { type, content, image } = lastAction.value
  
  if (type === 'message') {
    sendMessage(content)
  } else if (type === 'quiz') {
    onQuickAction('quiz')
  } else if (type === 'photo' && image) {
    messages.value.push({ role: 'user', content: '帮我识别这座古建筑' })
    scrollToBottom()
    aiTyping.value = true
    scrollToBottom()
    
    setTimeout(() => {
      aiTyping.value = false
      messages.value.push({
        role: 'ai',
        type: 'image',
        image: image,
        content: `🏛️ <b>AI识别结果</b>\n\n根据图像分析，这座建筑具有以下特征：\n\n• <b>风格</b>：徽派建筑风格\n• <b>特征元素</b>：白墙黛瓦、马头墙\n• <b>结构特点</b>：砖木结构，天井布局\n• <b>装饰艺术</b>：木雕窗棂、砖雕门楼\n\n💡 <b>知识拓展：</b>\n${knowledgeBase['徽派建筑']?.substring(0, 200)}...\n\n📸 识别置信度：87%\n⚠️ 以上为AI模拟识别结果，仅供参考`,
      })
      scrollToBottom()
    }, 1500)
  }
}

// 显示错误信息
function showError(message) {
  errorToast.value = {
    show: true,
    message: message || '操作失败，请重试'
  }
}

// 滚动到底部
function scrollToBottom() {
  nextTick(() => {
    if (chatContainer.value) {
      chatContainer.value.scrollTop = chatContainer.value.scrollHeight
    }
  })
}

// 清理函数
onUnmounted(() => {
  // 清理定时器等资源
})

onMounted(() => {
  scrollToBottom()
})
</script>

<style scoped>
.ai-assistant__header {
  padding: 0 16px 16px;
}
.ai-assistant__header-desc {
  font-size: 12px;
  color: rgba(255,255,255,0.7);
  margin-top: 4px;
  letter-spacing: 0.05em;
}

/* 快捷入口 */
.ai-assistant__quick-bar {
  display: flex;
  gap: 0;
  padding: 12px 8px;
  background: #fff;
  border-bottom: 1px solid #F0EAE0;
}
.ai-assistant__quick-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  color: #7A6F62;
  cursor: pointer;
}
.ai-assistant__quick-icon {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 对话区域 */
.ai-assistant__chat {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  background: #F7F3EE;
}

/* 欢迎消息 */
.ai-assistant__welcome {
  text-align: center;
  padding: 40px 20px;
}
.ai-assistant__welcome-icon {
  font-size: 48px;
  margin-bottom: 12px;
}
.ai-assistant__welcome-title {
  font-size: 18px;
  font-weight: 600;
  color: #3D3229;
  margin-bottom: 8px;
}
.ai-assistant__welcome-desc {
  font-size: 13px;
  color: #9B8E7E;
  margin-bottom: 24px;
  line-height: 1.6;
}
.ai-assistant__suggest-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: center;
}
.ai-assistant__suggest {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  background: #fff;
  border-radius: 20px;
  font-size: 13px;
  color: #3D3229;
  cursor: pointer;
  border: 1px solid #F0EAE0;
  transition: all 0.2s;
}
.ai-assistant__suggest:active {
  background: #F0EAE0;
  transform: scale(0.97);
}

/* 消息 */
.ai-assistant__msg {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
  align-items: flex-start;
}
.ai-assistant__msg--user {
  justify-content: flex-end;
}
.ai-assistant__msg-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 600;
  flex-shrink: 0;
}
.ai-assistant__msg-avatar--ai {
  background: linear-gradient(135deg, #3D5A59, #5B7B7A);
  color: #fff;
}
.ai-assistant__msg-avatar--user {
  background: linear-gradient(135deg, #C89B3C, #D4B060);
  color: #fff;
}
.ai-assistant__msg-bubble {
  max-width: 75%;
  padding: 10px 14px;
  border-radius: 14px;
  font-size: 13px;
  line-height: 1.7;
  word-break: break-word;
}
.ai-assistant__msg-bubble--ai {
  background: #fff;
  color: #3D3229;
  border-top-left-radius: 4px;
  box-shadow: 0 1px 4px rgba(61,50,41,0.06);
}
.ai-assistant__msg-bubble--user {
  background: linear-gradient(135deg, #3D5A59, #5B7B7A);
  color: #fff;
  border-top-right-radius: 4px;
}
.ai-assistant__msg-text {
  white-space: pre-wrap;
}
.ai-assistant__msg-text :deep(b) {
  color: #5B7B7A;
  font-weight: 600;
}

/* 图片识别结果 */
.ai-assistant__msg-image-result {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.ai-assistant__msg-photo {
  width: 100%;
  max-height: 160px;
  object-fit: cover;
  border-radius: 8px;
}

/* 问答 */
.ai-assistant__msg-quiz {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.ai-assistant__quiz-question {
  font-size: 14px;
  font-weight: 600;
  color: #3D3229;
  margin-bottom: 4px;
}
.ai-assistant__quiz-option {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: 8px;
  background: #F7F3EE;
  font-size: 13px;
  color: #3D3229;
  cursor: pointer;
  transition: all 0.2s;
  border: 1.5px solid transparent;
}
.ai-assistant__quiz-option:active {
  transform: scale(0.98);
}
.ai-assistant__quiz-option--selected {
  border-color: #5B7B7A;
  background: rgba(91,123,122,0.06);
}
.ai-assistant__quiz-option--correct {
  border-color: #5B7B7A;
  background: rgba(91,123,122,0.1);
  color: #5B7B7A;
  font-weight: 500;
}
.ai-assistant__quiz-option--wrong {
  border-color: #B85C38;
  background: rgba(184,92,56,0.06);
  color: #B85C38;
}
.ai-assistant__quiz-label {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: #E8E0D4;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 600;
  flex-shrink: 0;
}

/* 打字动画 */
.ai-assistant__typing {
  display: flex;
  gap: 4px;
  padding: 4px 0;
}
.ai-assistant__typing span {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #9B8E7E;
  animation: typingBounce 1.2s infinite;
}
.ai-assistant__typing span:nth-child(2) { animation-delay: 0.2s; }
.ai-assistant__typing span:nth-child(3) { animation-delay: 0.4s; }
@keyframes typingBounce {
  0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
  30% { transform: translateY(-6px); opacity: 1; }
}

/* 输入栏 */
.ai-assistant__input-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  background: #fff;
  border-top: 1px solid #F0EAE0;
}
.ai-assistant__input {
  flex: 1;
  height: 36px;
  border: 1px solid #E8E0D4;
  border-radius: 18px;
  padding: 0 14px;
  font-size: 13px;
  outline: none;
  background: #F7F3EE;
  color: #3D3229;
}
.ai-assistant__input::placeholder {
  color: #9B8E7E;
}
.ai-assistant__input:focus {
  border-color: #5B7B7A;
  background: #fff;
}
.ai-assistant__input:disabled {
  background: #F0EAE0;
  color: #9B8E7E;
  cursor: not-allowed;
}

/* 错误消息 */
.ai-assistant__msg-error {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  background: rgba(184,92,56,0.06);
  border-radius: 8px;
  border-left: 3px solid #B85C38;
  font-size: 12px;
  color: #B85C38;
}

/* 加载状态 */
.ai-assistant__quick-item:disabled,
.ai-assistant__suggest:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.ai-assistant__quick-item:disabled:active,
.ai-assistant__suggest:disabled:active {
  transform: none;
  background: none;
}
</style>
