'use strict';
// Period details are fictional archive metadata; never contact external services.
const m18Meta={
 bbs:{year:2007,count:18642,mail:'class7@class.example',res:'1024×768',browser:'IE 6.0 / Firefox 2.0',links:[['guestbook','班级留言簿','guest'],['school','锦陵中学','school'],['board-games','电脑兴趣小组','lab']]},
 lab:{year:2006,count:9431,mail:'webmaster@class.example',res:'800×600 以上',browser:'IE 6.0 以上',links:[['school','锦陵中学','school'],['library','校图书馆','library']]},
 citybbs:{year:2004,links:[['parent-rules','版规',''],['parent-choice','升学交流',''],['parent','讨论版首页','']]},
 searchbbs:{year:2009,links:[['tieba','本吧首页',''],['search','站内搜索','']]},
 school:{year:2005,count:82371,mail:'webmaster@school.example',res:'1024×768（兼容800×600）',browser:'IE 6.0 以上',links:[['gov','教育信息网','gov'],['library','校图书馆','library'],['forum','班级网站','bbs']]},
 gov:{year:2006,links:[['school','学校网站','school'],['edu-service','办事指南',''],['archive-gov','历年资料','']]},
 corp:{year:2005,count:23819,mail:'office@hongyuan.example',res:'1024×768',browser:'IE 6.0 及以上',links:[['company-products','产品目录',''],['company-cases','工程实例',''],['company-services','联系业务','']]},
 office:{year:2004,links:[['oa-index','系统首页',''],['oa-lock','档案阅览','']]},
 mail:{year:2008,links:[['mail','收件箱',''],['mail-sent','已发送',''],['mail-draft','草稿箱','']]},
 paper:{year:2008,links:[['archive-news','往期电子报',''],['news-city','本地新闻','']]},
 catalog:{year:2004,links:[['library','馆藏检索',''],['library-notice','借阅公告',''],['school','学校主页','school']]},
 weather:{year:2006,links:[['weather','天气查询',''],['weather-history','历史天气',''],['weather-plum','气象知识','']]},
 qa:{year:2008,links:[['know','问题首页',''],['search','搜索','']]},
 micro:{year:2009,links:[['micro','动态首页','']]},
 space:{year:2008,count:1362,links:[['space-guest','给我留言','guest'],['space-album','相册',''],['space-logs','日志','']]}
};
function m18Picture(name,alt,w=88,h=31,animated=false){return `<img class="m18-pixel${animated?' retro-emo':''}" src="${A}period18/${name}.${animated&&retroMotion()?'gif':'png'}" width="${w}" height="${h}" alt="${E(alt)}">`;}
function m18Links(list,badges=false){return list.filter(([id])=>pages[id]).map(([id,t,b])=>badges&&b?`<a href="#${E(id)}" data-route="${E(id)}" title="${E(t)}">${m18Picture(b,t)}</a>`:anchor(id,t)).join('');}
function m18Counter(n,kind){return `<span class="m18-counter counter-${kind}" role="img" aria-label="访问计数 ${n}">${String(n).padStart(6,'0').split('').map(x=>`<i>${x}</i>`).join('')}</span>`;}
function m18FooterDetail(p,f,last){let m=m18Meta[f.kind];if(!m)return '';let exchange=['school','catalog','bbs','lab'].includes(f.kind);let seen=new Set();let filtered=m.links.filter(([id])=>pages[id]&&id!==p.id&&(!exchange||pages[id].site!==p.site)&&!seen.has(id)&&seen.add(id));let links=m18Links(filtered,exchange||f.kind==='space');let counter=m.count?`<span class="m18-counterline">${f.kind==='space'?'来过小窝的朋友':'本站访问计数'} ${m18Counter(m.count,f.kind)}</span>`:'';let tech=m.browser?`<span>推荐浏览器：${E(m.browser)}　最佳显示：${E(m.res)}</span>`:'';let mail=m.mail?`<span>站长信箱：<span class="m18-address">${E(m.mail)}</span></span>`:'';
 let update=last?`<span>最后更新：${E(last)}</span>`:'';
 // Office and mail are application chrome, not public personal homepages.
 if(f.kind==='office'||f.kind==='mail')return `<div class="m18-app-status"><span class="m18-status-dot"></span><b>${f.kind==='office'?'档案服务器 / 查询就绪':'邮件归档 / 文件夹就绪'}</b><span>${links}</span><span>2010 · 只读浏览</span></div>`;
 return `<div class="m18-footer-detail m18-${f.kind}">${links?`<div class="m18-exchange"><b>${exchange?'友情链接':f.kind==='space'?'我的小窝':f.kind==='corp'?'业务导航':'栏目索引'}</b><div>${links}</div></div>`:''}<div class="m18-maintenance">${counter}${update}<span>© ${m.year}－2010</span>${tech}${mail}</div></div>`;
}
function m18HomeDetail(p){if(!m17Home(p)||p.gate)return '';let f=m17Profile(p).kind;switch(f){
 case 'school':return `<div class="m18-campus-flash"><span class="m18-campus-stamp">${m18Picture('campus-news','校园快讯',64,24,true)}</span><div><b>校内通知</b> ${anchor('school-notices','毕业生有关材料领取通知')}　${anchor('school-news','校园新闻')}</div><div class="m18-campus-marquee" aria-label="校内公告"><span>校园信息网欢迎您的访问！　　毕业年级有关通知请查看校内公告　　</span></div><span class="m18-campus-pager">${anchor('library','馆藏查询')}　${anchor('gov','教育资讯')}</span></div>`;
 case 'lab':return `<div class="m18-lab-maint">${m18Picture('construction','小组网页施工中',88,31,true)}<div><b>小组程序下载站</b><small>机房测试：VB / Flash / HTML　　欢迎同学交作品</small></div><div>${anchor('guestbook','留言 / 找站长')}　${anchor('board-games','作品列表')}</div></div>`;
 case 'bbs':return `<div class="m18-bbs-door">${m18Picture('mailbox','留言簿',32,24,true)}<b>七班交流站</b>${anchor('guestbook','新留言')} ${anchor('album','同学相册')} ${anchor('roster','同学录')}<span>欢迎老同学回来 ^_^</span></div>`;
 case 'citybbs':return `<div class="m18-city-ad"><strong>南京 · 生活</strong><span>家长交流　升学咨询　学校与班务</span>${anchor('parent-choice','进入讨论版 »')}</div>`;
 case 'corp':return `<div class="m18-corp-ribbon"><b>宏远建材</b><span class="m18-corp-message">混凝土制品　·　工程配套　·　供货服务</span>${anchor('company-products','产品一览 »')}</div>`;
 case 'gov':return `<div class="m18-gov-services"><b>公共服务</b>${anchor('edu-enroll','招生信息')}${anchor('edu-service','办事指南')}${anchor('edu-notice','通知公告')}</div>`;
 case 'weather':return `<div class="m18-weather-service">${m18Picture('cloud','天气服务',44,26,true)}<b>气象服务</b>${anchor('weather-history','历史观测')} ${anchor('weather-plum','梅雨知识')}</div>`;
 case 'paper':return `<div class="m18-paper-line"><b>电子报</b>${anchor('archive-news','往期查询')} · ${anchor('news-city','本地新闻')}</div>`;
 case 'catalog':return `<div class="m18-library-note">${m18Picture('library','图书馆',88,31)}<span>读者服务　｜　${anchor('library-notice','借阅公告')}　${anchor('school','学校主页')}</span></div>`;
 default:return '';
}}
// Align the historical release-thread copy with the controls in this revision.
(()=>{
 const s=pages['soko-post'],m=pages['maze-post'];
 if(s){s.text='把以前那个推箱子翻出来改了，原来地上画红点，往上推就是了，一点意思都没有。这回要自己从入口走到另一头，有的箱子得先绕到背后再推。\n\n一进去就能看见整个仓库，嫌小的话点下面的“近看”。卡住按Z退几步。我昨晚自己把第二关重来了三遍……过了记得再看一眼全图。';s.replies[5].text='江野你那个地图也太长了吧，我家还是大屁股显示器，箱子挤得跟小方块一样 = =';s.replies[6].text='点下面的近看，小人走到哪就跟到哪。想看看还有多远再切回全图。你家显示器又没坏，别怪它啦哈哈';}
 if(m){m.text='信息课上老师叫我们画线路图，我晚上顺手写了这么个小东西。方向键走，走错了就朝刚才的方向反着走，线会跟着收回来。还可以按Z。\n\n后面两块有单向线和开关，刚才李思远试第二关的时候就忘了踩。第三块我自己折腾了好半天，帮我看看还有没有怪毛病。';m.replies[4].text='第三关我把那个点亮了，又退回去一格，怎么刚点亮的灯也灭了？？';m.replies[5].text='你把线从那个点撤掉了啊！我刚也这样，后来重新接上才过去的。';m.replies[10].text='出不去先别点重来，八成漏了个金色接点。原路退几格试试，Z也可以。';}
 const edits={
 'ext-life-5':{text:'花的那只，昨天趴在自行车座上，谁把它弄走了？我放学去推车的时候它还蹲着，怎么叫都不肯下来，后来车棚大爷来了才肯动。今天跑过去看，一根猫毛都没有 - -',replies:{0:'下午还在围墙旁边呢。我拿相机想给它照一张，刚蹲下去它就从栏杆缝里钻走了。',3:'今天一摸车座全是脚印！还是湿的，我白拿纸擦了半天。',5:'那猫是不是认人的啊？我一靠近就跑，王倩往那一蹲它居然还慢吞吞走过去。[[angry]]'}},
 'ext-life-4':{replies:{0:'我那台电池也不太行。上次出去拍到一半就显示没电，关了再开居然又能拍两张……等我晚上充一下。',3:'周五我带去，你把卡里原来的东西先拷出来啊，别到时候按错键把照片全弄没了。'}},
 'ext-tieba-4':{text:'初三的，最近天天被我爸问志愿= = 成绩在年级一百上下，两个学校都有同学想去，我自己还没定。锦陵平时作业多不多？从北门骑车进去方便么？有在读的说说呗。',replies:{2:'两个学校一个离家近，一个有我们班好几个人报。我妈就想让我报近的，我倒有点想跟同学一起。',3:'有空去门口看看呀，光看贴吧不准的。我初三的时候跟我爸跑了两个学校，回来才发现坐车时间差了一大截。'}},
 'more-parent-18':{replies:{2:'就是老忘记哪天要还。有两回临睡前才想起来，第二天同学要用，她又翻书包找了半天。',3:'我们家以前也是，后来买了本挂历，在还书那天画个圈。日子让孩子自己记，不然大人天天提醒也不是个办法。',7:'图书馆里先翻几页，真爱看再借走。她自己选的书，倒不用你费劲劝。'}},
 'ext-life-6':{replies:{0:'写你欠我两顿饭，下面记得留个地方签名。省得过几年见面又不认账。[[laugh]]',1:'我给每个人抄一句歌词，写到后面脑子都乱了。有一页写完才发现跟前一个人是同一句，幸好没交出去。',5:'求你别画我的眼镜……上次黑板报里你画的那个戴眼镜的小人，全班一眼就认出来了！'}},
 'ext-parent-3':{replies:{2:'那我早些出门吧，母亲早上习惯在家吃稀饭，等她收拾好估计也要八点多。',3:'有的换乘通道走起来倒比坐车还累，老人慢慢走就是了，别跟后头赶路的人挤。'}},
 };for(const [id,e] of Object.entries(edits)){let p=pages[id];if(!p||p.kind!=='thread'||p.gate||p.links?.length)continue;if(e.text)p.text=e.text;for(const [n,t] of Object.entries(e.replies||{}))if(p.replies[n]&&!p.replies[n].links?.length)p.replies[n].text=t;}
 const extras={
 'm16-edu-news-8':['展示中，有同学把一张照片存成了接近两兆的文件，机房打开时要等上好一会儿。指导教师建议先另存小尺寸副本，再用于网页，原照片仍由学生自己保存。对于需要在两台电脑之间传递的作品，可将网页、图片及其他文件一起复制，切勿只交一个首页文件。','部分作品将在学期结束前选入学校信息技术栏，展示时注明制作班级。'],
 'm16-edu-news-2':['据了解，有学校在图书室门口放置一张借阅登记表，供午间值班教师记录当天未能办理的事项。学生若需找的图书正在外借，可先在服务台登记书名，不必在短短的午休时间里反复翻找书架。','调整开放时间以后，校方将根据实际借阅人数再作安排。阅览座位不足时，可先办理外借手续。'],
 'm16-edu-news-6':['不少学生把书名和原来购书时夹在书中的小纸条一并带来。有班级将书分成文学、科普、工具书三个小区域，负责登记的同学在旁边协助查找。书籍交换没有统一的价格，双方商量好即可。','活动结束后，学校将保留部分同学自愿捐出的书目，并在班级图书角贴出新增书籍的清单。'],
 'm16-edu-news-3':['在观摩课结束后的交流中，教师还谈到磁带录音在课堂使用中的几个实际问题：一首歌录在磁带中间，找准起始位置往往要花些时间，音量也容易在换曲时发生变化。备课时可先把所需的段落记下，电子琴伴奏则可根据班级的演唱速度适当调整。'],
 'm15-edu-archive-12':['各校在春季室外活动较多的时段，可安排值日教师查看操场边、楼梯转角及饮水处等使用频繁的地点。值日记录应注明发现问题的时间和所在位置，以便总务人员查找；能够由普通清洁工作处理的事项与设备维修事项分别登记。'],
 'm15-edu-archive-14':['班主任汇总时应将教材封面所印的出版社及年级册次一同记入清单。发现同一班级多人领错同一种教材的，可先集中核查发放记录。新学期课业所需的临时用书，由任课教师另作安排，补书前不宜要求学生重复购买。']};
 for(const [id,paras] of Object.entries(extras)){let p=pages[id];if(p?.kind==='article'&&!p.gate&&!p.links?.length&&Array.isArray(p.paras))p.paras.splice(Math.max(1,p.paras.length-1),0,...paras);}
})();
