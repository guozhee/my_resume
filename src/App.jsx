import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { 
  Camera, 
  Film, 
  Monitor, 
  BarChart, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink,
  ChevronRight,
  Code,
  Users,
  Smartphone,
  Globe,
  ArrowRight,
  Compass,
  Cpu,
  Layers,
  Settings,
  Zap,
  TrendingUp
} from 'lucide-react';

const App = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // --- Data ---
  const skills = [
    {
      category: "创作工具 / Tools",
      items: ["Premiere Pro", "After Effects", "DaVinci Resolve", "Photoshop", "Lightroom"],
      icon: <Film className="w-5 h-5" />
    },
    {
      category: "技术与流程 / Technical",
      items: ["DIT 数据管理", "后期制片管控", "调色工作流", "航拍/延时摄影", "多机位直播方案", "计算机技术排障"],
      icon: <Settings className="w-5 h-5" />
    },
    {
      category: "增长运营 / Strategy",
      items: ["账号矩阵搭建", "选题策划", "流量趋势分析", "线索转化闭环", "社群/私域运营", "商务对接"],
      icon: <TrendingUp className="w-5 h-5" />
    }
  ];

  const experience = [
    {
      company: "上海龙创汽车设计股份有限公司",
      role: "后期制作主管",
      period: "2022.04 - 2025.09",
      tags: ["龙瞳改装", "汽车改装", "品牌运营"],
      desc: (
        <>
          从0到1构建“<a href="https://space.bilibili.com/3546649672550967" target="_blank" rel="noreferrer" className="underline decoration-zinc-300 hover:text-black transition-colors">龙瞳改装</a>”品牌传播链路，负责品牌端与产品端影视制作。实现坦克400探月套件上市首日销售额80w+，单条视频线索20+。
        </>
      )
    },
    {
      company: "广州超境汽车科技有限公司",
      role: "后期制作主管",
      period: "2022.03 - 2024.03",
      tags: ["超境汽车", "熬夜频道", "汽车行业"],
      desc: (
        <>
          搭建“<a href="https://space.bilibili.com/1815148053" target="_blank" rel="noreferrer" className="underline decoration-zinc-300 hover:text-black transition-colors">超境汽车</a>”品牌部，全面负责全系产品影视及平面视觉。主导品牌栏目“<a href="https://space.bilibili.com/24722826" target="_blank" rel="noreferrer" className="underline decoration-zinc-300 hover:text-black transition-colors">熬夜频道</a>”及《方向敢》制作，实现全网粉丝140w+，播放量1175.8w次。
        </>
      )
    },
    {
      company: "易简广告传媒集团股份有限公司",
      role: "视频编辑 / 导演",
      period: "2019.05 - 2022.02",
      tags: ["爱泡研究所", "数码自媒体", "从3k到13w"],
      desc: (
        <>
          负责数码自媒体“<a href="https://space.bilibili.com/336251563" target="_blank" rel="noreferrer" className="underline decoration-zinc-300 hover:text-black transition-colors">爱泡研究所</a>”的整体选题与后期制作，推动B站粉丝实现40倍增长（3k至13w+），总播放量近2000w。
        </>
      )
    },
    {
      company: "广州澎派文化传播有限公司",
      role: "影视制作 / 摄影",
      period: "2016.01 - 2018.07",
      tags: ["院线电影", "大型纪录片", "后期制片"],
      desc: "参与3部院线电影及20多部商业广告。具备深厚的DIT、剪辑、调色及制片对接经验。"
    }
  ];

  const projects = [
    { 
      title: "《世界城市日》广州宣传片", 
      role: "后期制片 / 摄影师 / DIT", 
      year: "2017",
      // 修改为本地路径，请在 github 仓库新建 assets 文件夹并上传图片
      image: "./assets/city_day.jpg", 
      link: "https://www.xinpianchang.com/a11304484" 
    },
    { 
      title: "熬夜频道《方向敢》", 
      role: "制片 / 摄影师", 
      year: "2020",
      image: "./assets/stay_up.avif", 
      link: "https://www.bilibili.com/video/BV1QC4y1H7Dt/" 
    },
    { 
      title: "超境汽车", 
      role: "技术主管 / 摄影师 / 后期导演 / 合成师 / 调色师", 
      year: "2022",
      image: "./assets/cyberspace.avif", 
      link: "https://www.xinpianchang.com/a12514620" 
    },
    { 
      title: "坦克400 探月天启套件", 
      role: "内容策划 / 摄影师 / 剪辑师 / 调色师", 
      year: "2025",
      image: "./assets/tank400.jpg", 
      link: "https://www.bilibili.com/video/BV1UDaYzuEtc" 
    }
  ];

  return (
    <div className="min-h-screen bg-white text-zinc-900 selection:bg-black selection:text-white font-sans overflow-x-hidden">
      {/* Progress Bar */}
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-black z-50 origin-left" style={{ scaleX }} />

      {/* Navigation */}
      <nav className="fixed w-full flex justify-between items-center px-8 py-6 z-40 bg-white/80 backdrop-blur-md border-b border-zinc-100/50">
        <div className="text-xl font-black tracking-tighter uppercase">Guo Zhe / 郭哲</div>
        <div className="hidden md:flex space-x-12 text-sm font-medium uppercase tracking-widest text-zinc-400">
          <a href="#about" className="hover:text-black transition-colors">About</a>
          <a href="#work" className="hover:text-black transition-colors">Career</a>
          <a href="#portfolio" className="hover:text-black transition-colors">Portfolio</a>
          <a href="#contact" className="text-black border-b border-black pb-1 font-bold">Contact</a>
        </div>
      </nav>

      {/* 1. Hero Section */}
      <section className="relative h-[90vh] flex flex-col justify-center px-8 md:px-24">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-6xl"
        >
          <span className="inline-block px-3 py-1 bg-zinc-100 text-[10px] font-bold tracking-[0.2em] uppercase mb-8 rounded-full text-zinc-600">
            Senior Post-Production Specialist & Content Strategist
          </span>
          <h1 className="text-6xl md:text-8xl font-black leading-tight tracking-tighter mb-10">
            逻辑支撑<span className="text-zinc-200">创意</span> <br /> 
            视觉驱动<span className="underline decoration-1 underline-offset-[12px]">价值</span>
          </h1>
          <p className="text-xl md:text-2xl text-zinc-400 max-w-3xl leading-relaxed mb-12">
            基于计算机科学的严谨逻辑，结合 10 年影视制作沉淀。深耕汽车与数码赛道，擅长以高水准的视觉语言转化为品牌的可视化增长。
          </p>
          
          <div className="flex flex-wrap gap-6">
             <a href="#work" className="bg-black text-white px-10 py-5 text-xs font-bold uppercase tracking-widest hover:bg-zinc-800 transition-all rounded-sm flex items-center gap-3 group shadow-xl">
                查看履历 <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
             </a>
             <a href="#contact" className="border border-zinc-200 px-10 py-5 text-xs font-bold uppercase tracking-widest hover:bg-zinc-50 transition-all rounded-sm">
                联系我
             </a>
          </div>
        </motion.div>
      </section>

      {/* 2. About Section */}
      <section id="about" className="py-32 px-8 md:px-24 bg-white border-t border-zinc-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
            <div className="lg:col-span-7 space-y-12">
               <div>
                 <h2 className="text-4xl font-black tracking-tighter mb-8 uppercase">Profile / 关于我</h2>
                 <p className="text-lg text-zinc-500 leading-relaxed max-w-2xl">
                   拥有 10 年影视制作沉淀，毕业于华南理工大学计算机专业。这种复合背景让我不仅能驾驭高标准的视觉审美，更能从技术底层优化后期全流程（DIT/制片/数据分析），为品牌创造实质价值。
                 </p>
               </div>
               
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="p-8 bg-zinc-50 rounded-2xl border border-zinc-100 hover:border-black transition-colors duration-500 group">
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center mb-6 shadow-sm group-hover:bg-black group-hover:text-white transition-colors">
                      <Code size={20} />
                    </div>
                    <h4 className="font-bold mb-2 uppercase tracking-widest text-sm">计算机思维</h4>
                    <p className="text-xs text-zinc-400 leading-relaxed italic">严密的逻辑性，让后期管线管理与技术排障更为高效。</p>
                  </div>
                  <div className="p-8 bg-zinc-50 rounded-2xl border border-zinc-100 hover:border-black transition-colors duration-500 group">
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center mb-6 shadow-sm group-hover:bg-black group-hover:text-white transition-colors">
                      <BarChart size={20} />
                    </div>
                    <h4 className="font-bold mb-2 uppercase tracking-widest text-sm">运营逻辑</h4>
                    <p className="text-xs text-zinc-400 leading-relaxed italic">深谙自媒体增长之道，擅长捕捉用户情绪驱动数据转化。</p>
                  </div>
               </div>

               <div className="bg-black text-white p-10 rounded-2xl relative overflow-hidden">
                  <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/5 rounded-full blur-2xl" />
                  <h4 className="text-[10px] font-black uppercase tracking-[0.3em] mb-6 text-zinc-500">Education Background</h4>
                  <div className="flex flex-col md:flex-row justify-between md:items-end gap-6">
                    <div>
                      <p className="font-bold text-2xl tracking-tight">华南理工大学 (SCUT)</p>
                      <p className="text-sm text-zinc-400 mt-1 uppercase tracking-widest">B.S. in Computer Science & Technology</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold text-zinc-500">2012 — 2016</p>
                    </div>
                  </div>
               </div>
            </div>

            <div className="lg:col-span-5 relative group">
               <motion.div 
                 initial={{ opacity: 0, x: 20 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 className="aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl relative z-10"
               >
                  <img 
                    // 替换为本地图片路径
                    src="./assets/avatar.jpg" 
                    alt="郭哲个人照"
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    // 如果图片不存在，显示一个优雅的灰色占位块
                    onError={(e) => {e.target.src="https://via.placeholder.com/600x800/f4f4f5/a1a1aa?text=Upload+to+Assets"}}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute bottom-8 left-8 text-white">
                    <p className="text-[10px] font-bold tracking-[0.4em] uppercase mb-1">Location</p>
                    <p className="text-sm font-medium">Guangzhou, China</p>
                  </div>
               </motion.div>
               <div className="absolute -inset-4 border-2 border-zinc-100 rounded-[2.5rem] -z-0 translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-500" />
            </div>
          </div>
        </div>
      </section>

      {/* 2.5 Skills Matrix Section */}
      <section className="py-24 bg-zinc-900 text-white px-8 md:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {skills.map((skill, idx) => (
              <div key={idx} className="space-y-8">
                <div className="flex items-center gap-4 text-zinc-500">
                  {skill.icon}
                  <span className="text-[10px] font-black uppercase tracking-[0.3em]">{skill.category}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item, i) => (
                    <span key={i} className="px-4 py-2 bg-zinc-800/50 rounded-full text-xs font-medium border border-zinc-700/50 hover:bg-white hover:text-black transition-all cursor-default">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Career Path Section */}
      <section id="work" className="py-32 px-8 md:px-24 bg-zinc-50 border-y border-zinc-100">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-24">
            <h2 className="text-5xl font-black tracking-tighter uppercase">Career Path / 职业履历</h2>
            <div className="hidden md:block h-[1px] flex-1 bg-zinc-200 ml-12"></div>
          </div>
          <div className="space-y-32">
            {experience.map((item, idx) => (
              <div key={idx} className="grid grid-cols-1 md:grid-cols-12 gap-10">
                <div className="md:col-span-5">
                  <span className="text-sm font-bold text-zinc-400 tracking-[0.2em] uppercase block mb-2">{item.period}</span>
                  <h3 className="text-xl font-bold tracking-tight">{item.company}</h3>
                </div>
                <div className="md:col-span-5">
                  <div className="text-lg font-black mb-4 uppercase tracking-tight inline-block border-b-2 border-black pb-1">{item.role}</div>
                  <div className="text-zinc-500 text-sm leading-relaxed">{item.desc}</div>
                </div>
                <div className="md:col-span-2 flex flex-wrap gap-2 h-fit justify-end items-start">
                   {item.tags.map((tag, tIdx) => (
                     <span key={tIdx} className="text-[9px] font-bold px-3 py-1 bg-white text-zinc-400 rounded-sm border border-zinc-200 uppercase">
                       {tag}
                     </span>
                   ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Portfolio Gallery */}
      <section id="portfolio" className="py-32 px-8 md:px-24 bg-white">
        <div className="max-w-7xl mx-auto text-center mb-20">
          <h2 className="text-4xl font-black tracking-tighter uppercase mb-4">Selected Work / 作品集</h2>
          <div className="w-12 h-1 bg-black mx-auto"></div>
        </div>
          
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
          {projects.map((proj, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              className="group relative bg-white overflow-hidden rounded-3xl aspect-video cursor-pointer border border-zinc-200 shadow-sm"
              onClick={() => window.open(proj.link, '_blank')}
            >
              <img 
                src={proj.image} 
                alt={proj.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                onError={(e) => {e.target.src="https://via.placeholder.com/800x450/f4f4f5/a1a1aa?text=Work+Thumbnail"}}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 p-10 flex flex-col justify-end text-white">
                <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-[10px] font-bold tracking-[0.3em] mb-4 block text-zinc-400">{proj.year}</span>
                  <h3 className="text-3xl font-bold mb-2 tracking-tight">{proj.title}</h3>
                  <p className="text-zinc-400 text-sm mb-6 max-w-sm">{proj.role}</p>
                  <div className="flex items-center text-[10px] font-bold uppercase tracking-widest gap-2 bg-white text-black w-fit px-5 py-2 rounded-full">
                    View Project <ExternalLink size={12} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. Interests & Insights */}
      <section className="py-32 bg-zinc-50 border-y border-zinc-100">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="flex-1 space-y-10">
              <div className="space-y-4">
                <h2 className="text-4xl font-black tracking-tighter uppercase">Interests & Insight</h2>
                <p className="text-zinc-400 text-lg leading-relaxed italic">
                  “除了专业的后期流程，我始终对记录生活本身保持热忱。”
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {[
                  { icon: <Camera />, title: "摄影 / 器材", desc: "追求极致的光影表达" },
                  { icon: <Compass />, title: "旅行 / 记录", desc: "跨越山海的视觉剪影" },
                  { icon: <Cpu />, title: "科技 / 数码", desc: "硬核产品的深度探索" },
                  { icon: <Monitor />, title: "数码生活", desc: "数字游民的极简主义" }
                ].map((item, i) => (
                  <div key={i} className="space-y-2 border-l border-zinc-200 pl-4">
                    <div className="text-zinc-900 mb-2">{item.icon}</div>
                    <h4 className="font-bold text-sm tracking-tight">{item.title}</h4>
                    <p className="text-[10px] text-zinc-400 uppercase tracking-widest">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="w-full md:w-[450px] bg-zinc-900 rounded-[3rem] p-12 text-white relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-x-12 -translate-y-12 blur-3xl group-hover:bg-white/20 transition-colors" />
              
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-black">
                    <Smartphone size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">微信公众号</h3>
                    <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Guo Zhe's Journal</p>
                  </div>
                </div>

                <p className="text-zinc-400 text-sm leading-relaxed mb-10">
                  关注我的公众号，这里没有生硬的广告，只有关于摄影技巧、最新数码器材测评、旅行随笔以及我眼中的科技生活。
                </p>

                <div className="bg-white p-6 rounded-2xl w-fit mx-auto md:mx-0 shadow-2xl">
                  <img 
  			src="./assets/qrcode.jpg" 
  			alt="Scan to Follow"
  			className="w-40 h-40 object-contain rounded-lg"
		  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-white pt-32 pb-12 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-24">
            <h2 className="text-7xl md:text-8xl font-black tracking-tighter uppercase leading-none">START A <br/> PROJECT?</h2>
            <div className="space-y-6">
              <p className="text-[10px] font-black tracking-[0.4em] uppercase text-zinc-400">Direct Contact</p>
              <a href="mailto:guozhee@163.com" className="text-2xl md:text-4xl font-bold hover:text-zinc-400 transition-colors underline underline-offset-[12px] block">
                guozhee@163.com
              </a>
              <p className="text-xl font-medium text-zinc-500">+86 139 2889 3832</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center py-12 border-t border-zinc-200 gap-8">
            <div className="flex gap-8 text-[10px] font-bold uppercase tracking-widest text-zinc-400">
              <a href="https://xhslink.com/m/98XpfLfUah5" target="_blank" rel="noreferrer" className="hover:text-black cursor-pointer">RedNote</a>
              <a href="https://weibo.com/guozhee" target="_blank" rel="noreferrer" className="hover:text-black cursor-pointer">Weibo</a>
              <a href="https://space.bilibili.com/885502" target="_blank" rel="noreferrer" className="hover:text-black cursor-pointer">Bilibili</a>
            </div>
            <p className="text-[10px] font-black tracking-[0.4em] text-zinc-300">GUO ZHE © 2026 ALL RIGHTS RESERVED</p>
            <div className="flex space-x-2">
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;