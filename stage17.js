'use strict';
// Site-specific period chrome. These additions are decorative or point to existing routes only.
const m17Profiles={forum:{kind:'bbs',badge:'forum',note:'七班同学交流站　|　建议使用 IE 6.0 以上浏览器',tech:'BBS 2.0'},games:{kind:'lab',badge:'games',note:'JY LAB / HTML · JavaScript · Flash 作品交流',tech:'1024 × 768'},parent:{kind:'citybbs',badge:'parent',note:'南京地区 · 家庭生活讨论版',tech:'讨论版管理'},tieba:{kind:'searchbbs',note:'千度贴吧　|　锦陵中学吧',tech:'千度社区'},school:{kind:'school',badge:'school',note:'锦陵中学办公室　|　建议 1024×768 分辨率浏览',tech:'校园信息网'},gov:{kind:'gov',note:'市教育信息网　|　主办：市教育局',tech:'信息发布'},company:{kind:'corp',badge:'company',note:'宏远建材有限公司　版权所有',tech:'建议使用 IE 6.0 及以上版本'},oa:{kind:'office',note:'宏远建材内部信息管理系统',tech:'档案阅览 / 只读'},mail:{kind:'mail',note:'安宁邮箱　|　个人邮件档案',tech:'邮件服务'},news:{kind:'paper',badge:'news',note:'宁城晚报电子版　|　宁城晚报社',tech:'往期检索'},library:{kind:'catalog',note:'锦陵中学图书馆　|　馆藏书目检索',tech:'读者服务'},weather:{kind:'weather',badge:'weather',note:'宁城气象信息网　|　天气资料查询',tech:'气象服务'},know:{kind:'qa',note:'千度知道　|　生活与学习',tech:'问题分类'},micro:{kind:'micro',note:'新潮微博　|　校园动态',tech:'2010年'},space:{kind:'space',badge:'space',note:'知微的小窝　^_^',tech:'欢迎来留言'}};
function m17Profile(p){return m17Profiles[retroCursor(p)]||m17Profiles[p.site]||m17Profiles.forum;}
function m17Badge(p){const b=m17Profile(p).badge;if(!b)return '';return `<img class="m17-badge retro-emo" src="${A}period17/${b}.${retroMotion()?'gif':'png'}" width="100" height="24" alt="" aria-hidden="true">`;}
function m17Home(p){return p.id===sites[p.site].nav[0][1]||p.id==='board-games';}
function m17Strip(p){if(!m17Home(p))return '';let nav=sites[p.site].nav,link=(id,t)=>pages[id]?anchor(id,t):'';switch(retroCursor(p)){
case 'games':return `<div class="m17-lab-strip">${m17Badge(p)}<span>PROGRAMS / GAMES / NOTES</span><span>${link('shoot-post','射击游戏')} | ${link('soko-post','仓库通路')} | ${link('maze-post','线路板')}</span></div>`;
case 'forum':return `<div class="m17-bbs-strip">${m17Badge(p)}<span>欢迎七班同学回来看看！</span><span>${link('roster','同学录')} | ${link('guestbook','留言簿')}</span></div>`;
case 'parent':return `<div class="m17-bbs-strip">${m17Badge(p)}<span>南京地区 &gt; 中学生家长讨论版</span><span>${link('parent-rules','版规')}</span></div>`;
case 'school':return `<div class="m17-school-strip">${m17Badge(p)}<b>校园信息</b><span>${link('school-news','校园新闻')}　|　${link('school-notices','通知公告')}　|　${link('library','图书馆')}</span></div>`;
case 'company':return `<div class="m17-corp-strip">${m17Badge(p)}<span>产品目录 / 工程实例 / 企业内刊</span><span>${link('company-products','产品中心')}　|　${link('company-cases','工程案例')}</span></div>`;
case 'weather':return `<div class="m17-weather-strip">${m17Badge(p)}<b>宁城天气资料</b><span>${link('weather-history','历史天气')}　${link('weather-plum','梅雨知识')}</span></div>`;
case 'news':return `<div class="m17-paper-strip">${m17Badge(p)}<span>电子版　2010年6月18日　星期五</span><span>${link('archive-news','往期检索')}</span></div>`;
case 'space':return `<div class="m17-space-strip">${m17Badge(p)}<span>欢迎踩踩~</span><span>${link('space-guest','给我留言')}　${link('space-album','相册')}</span></div>`;
default:return '';}}
function m17Footer(p){const f=m17Profile(p),home=sites[p.site].nav[0][1];let link=(id,t)=>pages[id]?anchor(id,t):'';let extra='';if(f.kind==='bbs'||f.kind==='lab'||f.kind==='citybbs'){let b=f.kind==='citybbs'?'parent':f.kind==='lab'?'games':null,ts=threads.filter(x=>b?x.board===b:pages[x.id]?.site==='forum'),count=ts.reduce((n,x)=>n+1+(pages[x.id]?.replies?.length||0),0);extra=`<span class="m17-count">主题 ${ts.length}　帖子 ${count}</span>`;}else if(f.kind==='space'){extra=`<span>${link('space-guest','留言簿')}　｜　${link('space-profile','个人档')}</span>`;}else if(f.kind==='paper'){extra=link('archive-news','往期报纸');}else if(f.kind==='corp'){extra=link('company-services','联系我们');}else if(f.kind==='catalog'){extra=link('library-notice','馆内公告');}let dates=Object.values(pages).filter(x=>x.site===p.site&&!x.gate&&typeof x.date==='string').flatMap(x=>[x.date,...(x.replies||[]).map(r=>r.date)]).filter(d=>/^20\d\d-\d\d-\d\d/.test(d)).sort();let last=dates.at(-1)?.slice(0,10);if(last&&!m18Meta[f.kind]&&['school','corp','bbs','lab','citybbs','catalog','weather','gov','space'].includes(f.kind))extra+=`<span class="m17-updated">资料更新：${E(last)}</span>`;let nav=sites[p.site].nav.slice(0,4).map(([n,id])=>anchor(id,n)).join('　|　');return `<footer class="site-footer m17-footer">${m18FooterDetail(p,f,last)}<div class="m17-footer-nav">${nav}</div><div class="m17-footer-info"><span>${E(f.note)}</span>${extra}<span>${E(f.tech)}</span></div><div class="m17-footer-bottom"><small>© 2010　${link(home,'返回首页')}</small><button class="classic-btn" data-action="add-bookmark">加入收藏</button></div></footer>`;}
// Hand-edited, non-clue conversations. Keep short confirmations; do not manufacture word counts.
(()=>{const edits={
 'more-study-46':['报告表里那一栏时间，到底填秒还是毫秒啊？我把实验时记在草稿纸上的数全抄过来了，一算平均速度吓我一跳。你们用的是老师发的那张表吧？',{0:'我也直接抄了毫秒数，算到最后速度大得吓人，才瞅见表头写的 s……',3:'实验台上压着一份样表，明天你去翻翻。',4:'重新算了一遍。我居然连长度也没换算……白写一晚上 = ='}],
 'ext-study-7':['明天默写高二的那几篇也算啊？上次发的范围被我夹在语文卷子里了，找半天只找到前面一张。谁手头有帮我瞅一眼。',{1:'我那两句每次都写反，背的时候明明好好的，一拿笔就完了 T T',2:'晚上QQ上互相抽？我吃完饭就上。',5:'你从前一句往下接，别每次都从头背。我以前背到一半忘了，就非得把前面全再背一趟。'}],
 'ext-life-21':['下周要是天好有人去玄武湖么？本来想这周出去的，我妈叫我把那堆卷子先订正完……想带相机去拍几张，省得放家里吃灰。',{1:'湖边风挺大的。上次我穿件短袖去，回来的时候恨不得把书包套身上。',2:'我骑车去啊，咱们在门口碰头？'}],
 'ext-life-25':['今天吃早饭的时候看钟已经七点多了，居然没挨我妈骂！平时这个点我都要坐在车上发呆了。翻钱包发现这个月月票也没剩几天，等月底不续了。',{0:'你哪天是准点出的门啊？六点四十的车你能六点五十才到站，服了',2:'嗯，卡当然留着啊，以后出去玩还得坐车。就是不用再办月票了。',3:'我妈今早叫我去买包子，我说都放假了怎么还六点多就叫我，她说早饭难道也放假……'}],
 'more-study-48':['求借一本小一点的英汉词典。家里那本砖头一样，放书包里沉得要命，课间跑去查个词还没找到地方就打铃了。旧的无所谓，能翻就成。',{0:'图书馆进门左边那一排不是有不少工具书么？不过有些只能在里面看，你先问问。',3:'太旧的有些词查不到，尤其课本后面新加的那些。'}],
 'ext-study-11':['谁家还有高二用的那本地理图册？我们班少了一本，翻遍讲台也没有，明天偏偏又要用。实在没有我去隔壁班问问。',{0:'我家还有上届的，不知道跟你们的地图一样不一样。你要不先拿去？',2:'好，明天中午我来你班门口，谢啦！'}],
 'ext-life-20':['谁把我的校服外套穿走了呀？蓝白的，袖口写了我名字的拼音，水笔写的有点掉色。今天到家才发现拿回来这件比我的短一截，穿都穿不上 = =',{1:'我袖口也写了字，不过写的是我妈的姓（别问为啥），你瞅清楚。',3:'下回你们换衣服能不能别全堆一张椅子上，光郭洋一个人就拿错两次了。'}],
 'ext-parent-18':['一大早去买菜，公交卡往袋子里一放就找不到了。回家把几样菜都倒出来找过，袋底也没有。里面还有些钱倒不要紧，天天坐车用惯了，临出门才发现卡不在真不方便。有人知道这种卡能不能补吗？',{2:'真是丢人，刚才把厨房的垃圾袋拎起来，卡就压在下面！劳烦各位了，我还准备再去一趟菜场的。'}],
 'ext-parent-19':['孩子中午放学出来想吃口热的，又没多长时间，说校门口几家店都排队。我有时去学校办事也在那儿吃，面条端上来一会儿工夫又要往回赶。大家平常怎么解决午饭的？',{1:'往前面路口走一点有几家小面馆，味道倒还行。就是中午十一点半以后人多，孩子赶时间的话要早一点。',2:'我今天在那儿等了足足二十分钟，回来饭都没吃完。'}],
 'more-parent-17':['孩子这两天看见电视上有人钓鱼，非要问我鱼竿长什么样。我想周末带她去玄武湖走走，顺便看看人家钓。好几年没从那边走了，不晓得哪段湖边现在方便过去？',{0:'我常从湖边走，有一段现在围起来了。领小孩的话还是走靠里的路，看一看就行，别往水边挤。',2:'光看，呵呵。她连鱼饵是什么都不晓得呢。'}],
 'more-parent-23':['请问南京哪里能买到字印得大一点的小说？家里老人退休了，平时就爱看书，最近老说眼睛花。我把台灯换了还是看不清，想找几本大字横排的，书旧一点也没关系。',{0:'我在图书馆见过字印得很大的书，好像是专门给老人看的，具体有没有小说就不清楚了。可以先问问借阅台。',3:'是的，竖排那本我给她读了两页，她说还不如听广播。看来还得带她去挑。'}],
 'ext-parent-13':['孩子那辆自行车后轮老是蹭泥瓦，放学回来一路叮叮当当的。车买了也没两年，推着走看不出哪儿坏了。想找个手艺好一点的师傅修修，学校附近或城南都行。',{1:'我家那辆前阵子也是，师傅说后轮偏了，拆下来调了好一会儿。原先我还拿钳子把泥瓦掰了掰，没用的。',2:'那我星期天推过去，省得他还骑去学校。'}],
 'more-parent-24':['整理抽屉翻出两部旧手机，一个屏幕坏了，一个按键怎么也按不动。电池还在里头，搁了几年了。直接当废品卖又不大放心，不知现在商场或营业厅有没有专门收这个的？',{2:'好像在哪个商场入口看见过一个箱子，下次路过我留意一下。'}],
 'more-parent-16':['我有个乡下的亲戚，孩子今年要上高中，家里经济上有些困难，托我帮忙问问学校助学金的事。他们不常来城里，想把要办的东西先准备全了再跑一趟。有办过的家长能不能说说大概手续？',{2:'谢谢楼上的几位。他家离城里有段路，我先把学校办公室的电话找来给他，免得来回跑。'}],
 'ext-tieba-10':['校服上衣找不到了！！！体育课前脱在操场边上，回来就没了。裤子还在，能只买一件上衣么？不想为了这点事买一整套啊。',{1:'先找你们班主任问一下总务处吧，我以前补过裤子，没让买整套。',3:'网上那个尺寸不一定准，还是拿旧裤子去比一下吧。'}],
 'tieba-uniform':['听说明年新生的校服要改？我表姐那届是蓝白色的，还蛮好看。有人见过新款没，千万别整个大红大绿的啊 = =',{0:'开学发了就知道啦。我们那会儿没发之前也有人传说要换成黑色，结果根本没有。'}],
 'ext-tieba-2':['毕业以后好久没回去打球了，今天跟几个以前同学约了下，想问问周末操场能不能进去啊？不想大老远跑来，门卫一句话又给赶走。',{0:'上个星期日回去过，门卫没让进，说校队在里面练球。',3:'放假的时候学校安排不一定跟平时一样。你们认识值班老师的话，先问一下再过去。'}],
 'more-tieba-6':['同桌过生日，想去广播站给她点首歌。以前只听过别人点的，自己没去过，不知道在哪登记啊？还有，能不能不念点歌的人名字……',{2:'那我写两首让他们挑好了。千万别念我的名字，念了她又要笑我。'}],
 'ext-tieba-11':['学校门口修路什么时候完啊？我早晨骑车过来绕了两次，那块蓝板子每天都在换位置。回家裤脚上全是灰，还被我妈问是不是又去打球了。',{1:'今天中午看又往前面挪了一截，原来那个口子已经堵起来了。',2:'算了明天我走大路吧，早出门五分钟总行了。'}],
 'ext-tieba-12':['高一高二期末是不是一起考啊？隔壁班说他们已经知道哪天考了，我们老师没讲，刚在吧里翻到一张表居然还是上学期的……',{2:'那我明天再去看公告栏好了，楼上那张表先别传了。'}],
 'more-tieba-1':['家里刚搬远了，今天跟我爸坐了一趟公交试时间，倒车那里等了蛮久的。早读迟到要记名，我想问问早上第一班车大概几点？',{0:'你从哪一站上啊？始发站和中途站时间差蛮多的，得说下线路。'}]
 };for(const [id,[text,replies]] of Object.entries(edits)){const p=pages[id];if(!p||p.kind!=='thread'||p.gate||p.links?.length)continue;p.text=text;for(const [i,t] of Object.entries(replies))if(p.replies[i])p.replies[i].text=t;}
})();
