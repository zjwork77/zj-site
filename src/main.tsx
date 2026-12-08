import { createRoot } from 'react-dom/client'
import { useEffect, useState } from 'react'
import './index.css'
import Elias from './elias'
import type { EliasProps } from './elias'

const BOOKS: NonNullable<EliasProps['books']> = [
  {
    label: 'Latest project',
    title: 'Invoicing App',
    coverLines: ['Invoic-', 'ing', 'app'],
    topics: ['Invoices', 'Payments', 'Pricing'],
    art: 'days',
    colors: { cover: '#d3e6f1', type: '#171412', spine: '#a3c8de' },
    chapter: 'Case study',
    chapterTitle: 'From handwriting to one tap',
    text: 'A seafood supplier wrote every invoice by hand, then typed it into Excel again. I built them an app in two days: pick a customer, tap a product, key in the weight, and their own price fills in.'
  },
  {
    label: 'Also built',
    title: 'Finance Dashboard',
    coverLines: ['Finance', 'dash-', 'board'],
    topics: ['Profit', 'Cash', 'Renewals'],
    art: 'sunrise',
    colors: { cover: '#f8dccb', type: '#171412', spine: '#ff9f80' },
    chapter: 'Case study',
    chapterTitle: 'Are we profitable, and why?',
    text: 'A marketing company had the numbers in Google Sheets but no quick answer. Now one live dashboard shows where the money flows, each month against break-even, and what needs attention.'
  },
  {
    label: 'In progress',
    title: 'Brand Hero Page',
    coverLines: ['Brand', 'hero', 'page'],
    topics: ['Design', 'Motion', 'Bilingual'],
    art: 'lamp',
    colors: { cover: '#d3e3d2', type: '#171412', spine: '#8fb59a' },
    chapter: 'Concept',
    chapterTitle: 'The business in three shots',
    text: 'Seafood prepared, packed on ice and delivered to the shop door, told in one animated hero, in Chinese and English. Ordering and product sections are next.'
  }
]


const BOOKS_ZH: NonNullable<EliasProps['books']> = [
  { ...BOOKS[0], label: '最新项目', title: '发票应用', topics: ['发票', '收款', '定价'], chapter: '案例', chapterTitle: '从手写到一点即成', text: '一家海鲜供应商每张发票都手写，再重新输入 Excel。我两天就为他们做好一个应用：选客户、点产品、输入重量，该客户的价格自动带入。' },
  { ...BOOKS[1], label: '也做过', title: '财务仪表板', topics: ['利润', '现金流', '续约'], chapter: '案例', chapterTitle: '有赚吗？为什么？', text: '一家营销公司的数字都在 Google Sheets 里，却没有快速答案。现在一个实时仪表板显示钱的流向、每月对比收支平衡，以及需要关注的事。' },
  { ...BOOKS[2], label: '进行中', title: '品牌首页', topics: ['设计', '动效', '双语'], chapter: '概念', chapterTitle: '三个镜头讲完一门生意', text: '海鲜处理、铺冰装箱、送到店门口，用一个中英双语的动画首页说完。下一步是下单和产品部分。' }
]

const App = () => {
  const [lang, setLang] = useState<string>(() => (window as any).ZJ_LANG || 'en')
  useEffect(() => {
    const on = (e: Event) => setLang((e as CustomEvent).detail)
    window.addEventListener('zj:lang', on)
    return () => window.removeEventListener('zj:lang', on)
  }, [])
  const zh = lang === 'zh'
  const t = (en: string, c: string) => (zh ? c : en)
  return (
  <Elias
    navExtra={<div className='zj-lang' role='group' aria-label='Language'><button type='button' data-l='en' aria-pressed={!zh}>EN</button><button type='button' data-l='zh' aria-pressed={zh}>中文</button></div>}
    brand={{ name: 'ZJ', href: '#top' }}
    navLinks={{
      left: [
        { label: t('Home', '首页'), href: '#top', active: true },
        { label: t('About', '关于我'), href: '#about' }
      ],
      right: [
        { label: t('Work', '作品'), href: '#work' },
        { label: t('How I work', '合作方式'), href: '#process' }
      ]
    }}
    navCta={{ label: t('Contact', '联系我'), href: '#contact' }}
    navStatus={{ label: t('Now building', '正在做'), detail: t('Brand page', '品牌页面') }}
    name={{ first: 'ZJ', last: 'Builds' }}
    intro={{
      roles: zh ? ['AI 落地实施', '风控出身', '中小企业伙伴'] : ['AI implementation', 'Ex-risk officer', 'SME partner'],
      headline: zh ? ['跳出循环，', '把时间', '拿回来。'] : ['Break the loop.', 'Get your', 'time back.'],
      description: zh
        ? '把 AI 用在真正有价值的地方。少做重复工，少出错，把时间拿回来。'
        : 'AI where it adds real value. Less busywork, fewer mistakes, more time back.'
    }}
    portrait={{ src: './portrait.webp', width: 1072, height: 1334, alt: t('ZJ smiling, in a black jacket with a red strap', 'ZJ 微笑，穿着黑色外套和红色背带') }}
    books={zh ? BOOKS_ZH : BOOKS}
    bookCard={{ href: '#work', open: t('Open', '打开'), close: t('Close and show the next project', '关闭并显示下一个项目'), folio: '1' }}
    letter={{
      eyebrow: t('A letter to SME owners', '给中小企业老板的一封信'),
      greeting: t('Dear business owner,', '亲爱的老板：'),
      stamp: t('Seal & send', '封缄寄出'),
      postmark: t('Penang', '槟城'),
      seal: 'Z',
      sealing: t('Sealed with a promise', '以承诺封缄'),
      messages: zh ? ['我会先处理最占用你一周时间的那件事。', '我会做最简单、能解决问题的工具，而不是最花哨的。', '我会保护好你的数字，让画面保持简单。', '我会一直陪着，直到你的团队真正喜欢用它。'] : [
        'I will start with the task that eats most of your week.',
        'I will build the simplest tool that fixes it, not the fanciest.',
        'I will keep your numbers private and your screens simple.',
        'I will stay until your team actually likes using it.'
      ],
      counter: t('Letter', '信件')
    }}
  />
  )
}

createRoot(document.getElementById('root')!).render(<App />)
