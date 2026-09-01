export type ChatMessage = {
  role: 'me' | 'ai'
  text: string
}

export type DemoScenario = {
  id: 'food' | 'clinic' | 'nail'
  label: string
  msgs: ChatMessage[]
  reply: string
}

export const demoScenarios: DemoScenario[] = [
  {
    id: 'food',
    label: '餐飲店家 · 訂位',
    msgs: [
      { role: 'ai', text: '今天想訂位還是外帶？' },
      { role: 'me', text: '六個人，七點' },
      { role: 'ai', text: '七點六位可以。上次你們坐靠窗那桌，還是幫你留一樣的？' },
      { role: 'me', text: '好，可以加菜給折扣嗎' },
      { role: 'ai', text: '折扣我不能直接答應，我把你的需求記下來、請老闆回你，通常十分鐘內。' },
    ],
    reply: '我先幫你記下來。這件事超出我能決定的範圍，我請老闆直接回你。',
  },
  {
    id: 'clinic',
    label: '診所諮詢 · 回診',
    msgs: [
      { role: 'ai', text: '您好，想先了解療程還是安排回診時間？' },
      { role: 'me', text: '上次做的那個療程' },
      { role: 'ai', text: '您上次的紀錄我這邊有。要先幫您排回診，還是由諮詢師跟您說明後續？' },
      { role: 'me', text: '效果保證會好嗎' },
      { role: 'ai', text: '效果因人而異，這部分我不會替醫師保證。我幫您安排諮詢師說明實際狀況。' },
    ],
    reply: '這部分涉及醫療判斷，我不會代替醫師回答。我先記錄您的問題，請諮詢師與您聯繫。',
  },
  {
    id: 'nail',
    label: '美甲工作室 · 預約',
    msgs: [
      { role: 'ai', text: '想預約哪一天？單色還是想做款式？' },
      { role: 'me', text: '週六下午，跟上次一樣' },
      { role: 'ai', text: '上次是霧面奶茶色加一顆鑽。週六下午兩點有空檔，幫你留？' },
      { role: 'me', text: '可以順便修腳嗎' },
      { role: 'ai', text: '可以加，但週六加項要看設計師時間。我先幫你標註，確認後回你。' },
    ],
    reply: '我先幫你記著。這個要跟設計師確認時間，確認後我馬上回你。',
  },
]
