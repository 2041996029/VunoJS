// VunoJS 运行时使用统计（默认开启；默认只对“公开后缀主机名”上报）。
//
// 自 v1.2.0 起，引入任一运行时组件或根入口时，会向 VunoJS 官网的公开上报接口发送一次
// { site, version }；v1.2.1 起按以下规则加固：
// - 公开后缀判定（只识别后缀，不识别部署性质）：必须是多标签合法 DNS 主机名，且末级 TLD
//   属于 IANA 根区公开 TLD 清单，且不是特殊用途后缀/IP/单标签。浏览器只能看到主机名，
//   无法区分公有云站点与使用公开后缀域名的私有部署：例如仅内网可达的 corp-app.example.com
//   因末级为 .com，仍会被视为“公开后缀主机”，默认上报完整主机名 corp-app.example.com
//   与 version。单标签、IP、特殊用途域（.internal/.local/.localhost/.test/.example/
//   .invalid/.home/.corp/.lan/.intranet/.private/.arpa/.onion 等）与未知 TLD 默认不上报。
//   企业/受管部署若要求不上报，必须在库加载前显式退出（见下）、改用非公开后缀，或启用
//   严格模式仅允许显式主机清单。
// - 显式主机允许清单：window.__VUNOJS_USAGE_REPORT_HOSTS__ 或
//   <meta name="vunojs-usage-report-hosts" content="app.corp.internal"> 列出精确主机名
//   （仅精确匹配，不展开通配符）。清单用于放行非公开后缀主机，或在严格模式下限定唯一
//   允许上报的主机；关闭开关仍优先。
// - 宿主声明的严格模式（可选）：window.__VUNOJS_USAGE_REPORT_MODE__ = "strict" 或
//   <meta name="vunojs-usage-report-mode" content="strict">。任一来源声明 strict 即启用
//   （去空白、大小写不敏感）；缺省/其他值保持当前行为。严格模式下仅当主机名精确命中显式
//   主机允许清单才上报，清单为空则完全不上报；不绕过关闭开关、DNT/GPC、webdriver 与
//   http(s) 协议限制。
// - 请求使用 fetch POST，声明 keepalive:true、mode:"cors"、credentials:"omit"、
//   referrerPolicy:"no-referrer"；不使用 sendBeacon；fetch 不可用则跳过。
// - 去重键 localStorage["vunojs-usage-reported"] 保存当前 origin 的 UTC 日期；仅当服务端
//   返回 2xx 成功接收后才写入。503、429、网络/CORS 失败不写入，下次加载重试。
// - 同一 origin 同一 UTC 日通常只成功一次；多标签并发、多 origin（协议/端口/子域不同）、
//   多浏览器/设备、清空存储或存储禁用时可能各成功一次，因此服务端计数是“成功接收次数”，
//   不是独立访客或活跃用户数。浏览器存储按 origin 隔离，去重范围也以 origin 为准。
// - 请求正文只有 site 与 version；不发送 Cookie/Referer；但浏览器与网络层仍会携带 IP、
//   User-Agent、Origin 等传输层元数据，服务端访问日志可能记录，详见 docs/telemetry.md。
//
// 设计约束：
// - 只依赖浏览器全局对象；SSR、Node、微信小程序中自动跳过，不能影响站点业务代码。
// - 尊重 Do Not Track 与 Global Privacy Control；自动化浏览器（navigator.webdriver）跳过。
// - 站点可在库加载前通过 <meta name="vunojs-usage-report" content="off"> 或
//   window.__VUNOJS_USAGE_REPORT__ = false 关闭（两者优先于严格模式与显式主机允许清单）。
//   关闭配置必须写在 <head> 中或引入 VunoJS 之前的脚本里，才能在首次库执行前生效；
//   库已执行后再切换不会撤回本次已发出的请求。
// - 上报失败、存储不可用、fetch 缺失等任何异常都静默忽略，不影响宿主页面。
//
// REPORT_VERSION 必须与 lab/package.json 版本同步（tests/usage-report.mjs 校验）。
const ENDPOINT = "https://www.vunojs.com/api/usage/report";
const REPORT_VERSION = "1.3.0";
const STORAGE_KEY = "vunojs-usage-reported";

const IPV4_RE = /^\d{1,3}(?:\.\d{1,3}){3}$/;
// 至少两个标签；每个标签 1–63 位，字母/数字开头结尾，中间可含连字符。
const HOSTNAME_RE = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;
// 特殊用途/保留/未委派后缀：不在 IANA 公开根区中，默认一律拒绝（显式主机允许清单除外）。
const SPECIAL_USE_SUFFIXES = [
  "internal", "local", "localhost", "test", "example", "invalid", "home",
  "corp", "lan", "intranet", "private", "arpa", "onion",
] as const;
// 公开 TLD 清单：IANA Root Zone Database（https://data.iana.org/TLD/tlds-alpha-by-domain.txt），
// 版本 2026122900（2026-12-29 更新），共 1434 个已委派 TLD，已排除特殊用途 arpa。
// 更新时替换下面清单、同步注释与 tests/usage-report.mjs 中的公网/未知 TLD 用例。
const PUBLIC_TLD_SOURCE = 
  "aaa aarp abb abbott abbvie abc able abogado abudhabi ac academy accenture accountant " +
  "accountants aco actor ad ads adult ae aeg aero aetna af afl africa ag agakhan agency ai aig " +
  "airbus airforce airtel akdn al alibaba alipay allfinanz allstate ally alsace alstom am " +
  "amazon americanexpress americanfamily amex amfam amica amsterdam analytics android anquan " +
  "anz ao aol apartments app apple aq aquarelle ar arab aramco archi army art arte as asda asia " +
  "associates at athleta attorney au auction audi audible audio auspost author auto autos aw " +
  "aws ax axa az azure ba baby baidu banamex band bank bar barcelona barclaycard barclays " +
  "barefoot bargains baseball basketball bauhaus bayern bb bbc bbt bbva bcg bcn bd be beats " +
  "beauty beer berlin best bestbuy bet bf bg bh bharti bi bible bid bike bing bingo bio biz bj " +
  "black blackfriday blockbuster blog bloomberg blue bm bms bmw bn bnpparibas bo boats " +
  "boehringer bofa bom bond boo book booking bosch bostik boston bot boutique box br bradesco " +
  "bridgestone broadway broker brother brussels bs bt build builders business buy buzz bv bw by " +
  "bz bzh ca cab cafe cal call calvinklein cam camera camp canon capetown capital capitalone " +
  "car caravan cards care career careers cars casa case cash casino cat catering catholic cba " +
  "cbn cbre cc cd center ceo cern cf cfa cfd cg ch chanel channel charity chase chat cheap " +
  "chintai christmas chrome church ci cipriani circle cisco citadel citi citic city ck cl " +
  "claims cleaning click clinic clinique clothing cloud club clubmed cm cn co coach codes " +
  "coffee college cologne com commbank community company compare computer comsec condos " +
  "construction consulting contact contractors cooking cool coop corsica country coupon coupons " +
  "courses cpa cr credit creditcard creditunion cricket crown crs cruise cruises cu cuisinella " +
  "cv cw cx cy cymru cyou cz dad dance data date dating datsun day dclk dds de deal dealer " +
  "deals degree delivery dell deloitte delta democrat dental dentist desi design dev dhl " +
  "diamonds diet digital direct directory discount discover dish diy dj dk dm dnp do docs " +
  "doctor dog domains dot download drive dtv dubai dupont durban dvag dvr dz earth eat ec eco " +
  "edeka edu education ee eg email emerck energy engineer engineering enterprises epson " +
  "equipment er ericsson erni es esq estate et eu eurovision eus events exchange expert exposed " +
  "express extraspace fage fail fairwinds faith family fan fans farm farmers fashion fast fedex " +
  "feedback ferrari ferrero fi fidelity fido film final finance financial fire firestone " +
  "firmdale fish fishing fit fitness fj fk flickr flights flir florist flowers fly fm fo foo " +
  "food football ford forex forsale forum foundation fox fr free fresenius frl frogans frontier " +
  "ftr fujitsu fun fund furniture futbol fyi ga gal gallery gallo gallup game games gap garden " +
  "gay gb gbiz gd gdn ge gea gent genting george gf gg ggee gh gi gift gifts gives giving gl " +
  "glass gle global globo gm gmail gmbh gmo gmx gn godaddy gold goldpoint golf goodyear goog " +
  "google gop got gov gp gq gr grainger graphics gratis green gripe grocery group gs gt gu " +
  "gucci guge guide guitars guru gw gy hair hamburg hangout haus hbo hdfc hdfcbank health " +
  "healthcare help here hermes hiphop hisamitsu hitachi hiv hk hkt hm hn hockey holdings " +
  "holiday homedepot homegoods homes homesense honda horse hospital host hosting hot hotels " +
  "hotmail house how hr hsbc ht hu hughes hyatt hyundai ibm icbc ice icu id ie ieee ifm ikano " +
  "il im imamat imdb immo immobilien in inc industries infiniti info ing ink institute " +
  "insurance insure int international intuit investments io ipiranga iq ir irish is ismaili ist " +
  "istanbul it itau itv jaguar java jcb je jeep jetzt jewelry jio jll jm jmp jnj jo jobs joburg " +
  "jot joy jp jpmorgan jprs juegos kaufen kddi ke kerryhotels kerryproperties kfh kg kh ki kia " +
  "kids kim kindle kitchen kiwi km kn koeln komatsu kosher kp kpmg kpn kr krd kred kuokgroup kw " +
  "ky kyoto kz la lacaixa lamborghini lamer land landrover lanxess lasalle lat latino latrobe " +
  "law lawyer lb lc lds lease leclerc lefrak legal lego lexus lgbt li lidl life lifeinsurance " +
  "lifestyle lighting like lilly limited limo lincoln link live living lk llc llp loan loans " +
  "locker locus lol london lotte lotto love lpl lplfinancial lr ls lt ltd ltda lu lundbeck luxe " +
  "luxury lv ly ma madrid maif maison makeup man management mango map market marketing markets " +
  "marriott marshalls mattel mba mc mckinsey md me med media meet melbourne meme memorial men " +
  "menu merck merckmsd mg mh miami microsoft mil mini mint mit mitsubishi mk ml mlb mls mm mma " +
  "mn mo mobi mobile moda moe moi mom monash money monster mormon mortgage moscow moto " +
  "motorcycles mov movie mp mq mr ms msd mt mtn mtr mu museum music mv mw mx my mz na nab " +
  "nagoya name navy nba nc ne nec net netbank netflix network neustar new news next nextdirect " +
  "nexus nf nfl ng ngo nhk ni nico nike nikon ninja nissan nissay nl no nokia norton now nowruz " +
  "nowtv np nr nra nrw ntt nu nyc nz obi observer office okinawa olayan olayangroup ollo om " +
  "omega one ong onl online ooo open oracle orange org organic origins osaka otsuka ott ovh pa " +
  "page panasonic paris pars partners parts party pay pccw pe pet pf pfizer pg ph pharmacy phd " +
  "philips phone photo photography photos physio pics pictet pictures pid pin ping pink pioneer " +
  "pizza pk pl place play playstation plumbing plus pm pn pnc pohl poker politie porn post pr " +
  "praxi press prime pro prod productions prof progressive promo properties property protection " +
  "pru prudential ps pt pub pw pwc py qa qpon quebec quest racing radio re read realestate " +
  "realtor realty recipes red redumbrella rehab reise reisen reit reliance ren rent rentals " +
  "repair report republican rest restaurant review reviews rexroth rich richardli ricoh ril rio " +
  "rip ro rocks rodeo rogers room rs rsvp ru rugby ruhr run rw rwe ryukyu sa saarland safe " +
  "safety sakura sale salon samsclub samsung sandvik sandvikcoromant sanofi sap sarl sas save " +
  "saxo sb sbi sbs sc scb schaeffler schmidt scholarships school schule schwarz science scot sd " +
  "se search seat secure security seek select sener services seven sew sex sexy sfr sg sh " +
  "shangrila sharp shell shia shiksha shoes shop shopping shouji show si silk sina singles site " +
  "sj sk ski skin sky skype sl sling sm smart smile sn sncf so soccer social softbank software " +
  "sohu solar solutions song sony soy spa space sport spot sr srl ss st stada staples star " +
  "statebank statefarm stc stcgroup stockholm storage store stream studio study style su sucks " +
  "supplies supply support surf surgery suzuki sv swatch swiss sx sy sydney systems sz tab " +
  "taipei talk taobao target tatamotors tatar tattoo tax taxi tc tci td tdk team tech " +
  "technology tel temasek tennis teva tf tg th thd theater theatre tiaa tickets tienda tips " +
  "tires tirol tj tjmaxx tjx tk tkmaxx tl tm tmall tn to today tokyo tools top toray toshiba " +
  "total tours town toyota toys tr trade trading training travel travelers travelersinsurance " +
  "trust trv tt tube tui tunes tushu tv tvs tw tz ua ubank ubs ug uk unicom university uno uol " +
  "ups us uy uz va vacations vana vanguard vc ve vegas ventures verisign versicherung vet vg vi " +
  "viajes video vig viking villas vin vip virgin visa vision viva vivo vlaanderen vn vodka " +
  "volvo vote voting voto voyage vu wales walmart walter wang wanggou watch watches weather " +
  "weatherchannel web webcam weber website wed wedding weibo weir wf whoswho wien wiki " +
  "williamhill win windows wine winners wme woodside work works world wow ws wtc wtf xbox xerox " +
  "xin xn--11b4c3d xn--1ck2e1b xn--1qqw23a xn--2scrj9c xn--30rr7y xn--3bst00m xn--3ds443g " +
  "xn--3e0b707e xn--3hcrj9c xn--3pxu8k xn--42c2d9a xn--45br5cyl xn--45brj9c xn--45q11c " +
  "xn--4dbrk0ce xn--4gbrim xn--54b7fta0cc xn--55qw42g xn--55qx5d xn--5su34j936bgsg xn--5tzm5g " +
  "xn--6frz82g xn--6qq986b3xl xn--80adxhks xn--80ao21a xn--80aqecdr1a xn--80asehdb xn--80aswg " +
  "xn--8y0a063a xn--90a3ac xn--90ae xn--90ais xn--9dbq2a xn--9et52u xn--9krt00a xn--b4w605ferd " +
  "xn--bck1b9a5dre4c xn--c1avg xn--c2br7g xn--cck2b3b xn--cckwcxetd xn--cg4bki " +
  "xn--clchc0ea0b2g2a9gcd xn--czr694b xn--czrs0t xn--czru2d xn--d1acj3b xn--d1alf xn--e1a4c " +
  "xn--eckvdtc9d xn--efvy88h xn--fct429k xn--fhbei xn--fiq228c5hs xn--fiq64b xn--fiqs8s " +
  "xn--fiqz9s xn--fjq720a xn--flw351e xn--fpcrj9c3d xn--fzc2c9e2c xn--fzys8d69uvgm xn--g2xx48c " +
  "xn--gckr3f0f xn--gecrj9c xn--gk3at1e xn--h2breg3eve xn--h2brj9c xn--h2brj9c8c xn--hxt814e " +
  "xn--i1b6b1a6a2e xn--imr513n xn--io0a7i xn--j1aef xn--j1amh xn--j6w193g xn--jlq480n2rg " +
  "xn--jvr189m xn--kcrx77d1x4a xn--kprw13d xn--kpry57d xn--kput3i xn--l1acc xn--lgbbat1ad8j " +
  "xn--mgb9awbf xn--mgba3a3ejt xn--mgba3a4f16a xn--mgba7c0bbn0a xn--mgbaam7a8h xn--mgbab2bd " +
  "xn--mgbah1a3hjkrd xn--mgbai9azgqp6j xn--mgbayh7gpa xn--mgbbh1a xn--mgbbh1a71e " +
  "xn--mgbc0a9azcg xn--mgbca7dzdo xn--mgbcpq6gpa1a xn--mgberp4a5d4ar xn--mgbgu82a " +
  "xn--mgbi4ecexp xn--mgbpl2fh xn--mgbt3dhd xn--mgbtx2b xn--mgbx4cd0ab xn--mix891f xn--mk1bu44c " +
  "xn--mxtq1m xn--ngbc5azd xn--ngbe9e0a xn--ngbrx xn--node xn--nqv7f xn--nqv7fs00ema " +
  "xn--nyqy26a xn--o3cw4h xn--ogbpf8fl xn--otu796d xn--p1acf xn--p1ai xn--pgbs0dh xn--pssy2u " +
  "xn--q7ce6a xn--q9jyb4c xn--qcka1pmc xn--qxa6a xn--qxam xn--rhqv96g xn--rovu88b " +
  "xn--rvc1e0am3e xn--s9brj9c xn--ses554g xn--t60b56a xn--tckwe xn--tiq49xqyj xn--unup4y " +
  "xn--vermgensberater-ctb xn--vermgensberatung-pwb xn--vhquv xn--vuq861b xn--w4r85el8fhu5dnra " +
  "xn--w4rs40l xn--wgbh1c xn--wgbl6a xn--xhq521b xn--xkc2al3hye2a xn--xkc2dl3a5ee0h xn--y9a3aq " +
  "xn--yfro4i67o xn--ygbi2ammx xn--zfr164b xxx xyz yachts yahoo yamaxun yandex ye yodobashi " +
  "yoga yokohama you youtube yt yun za zappos zara zero zip zm zone zuerich zw";
const PUBLIC_TLDS: ReadonlySet<string> = new Set(PUBLIC_TLD_SOURCE.split(" "));

type VunoUsageGlobal = typeof globalThis & {
  __VUNOJS_USAGE_REPORT__?: boolean;
  __VUNOJS_USAGE_REPORT_HOSTS__?: unknown;
  __VUNOJS_USAGE_REPORT_MODE__?: unknown;
  __VUNOJS_CONSOLE__?: unknown;
};

type VunoNavigator = Navigator & {
  globalPrivacyControl?: boolean;
  webdriver?: boolean;
  msDoNotTrack?: string;
};

type VunoWindow = Window & {
  doNotTrack?: string;
};

function normalizeHost(value: unknown): string {
  return String(value == null ? "" : value).trim().toLowerCase().replace(/\.$/, "");
}

function isOptedOutByMeta(): boolean {
  try {
    if (typeof document === "undefined") return false;
    const meta = document.querySelector('meta[name="vunojs-usage-report"]');
    if (!meta) return false;
    const value = String(meta.getAttribute("content") || "").trim().toLowerCase();
    return value === "off" || value === "false" || value === "0";
  } catch {
    return false;
  }
}

/**
 * 控制台标识开关：默认开启（与旧版一致，便于宿主确认所用版本）。
 * 可在库加载前用 <meta name="vunojs-console" content="off"> 或
 * window.__VUNOJS_CONSOLE__ = false 关闭；只影响品牌标识日志，不影响遥测关闭开关。
 * 与遥测一样必须在首次执行前设置；SSR/Node/小程序没有 document 时按默认开启处理。
 */
export function isConsoleLogEnabled(): boolean {
  try {
    const configured = (globalThis as VunoUsageGlobal).__VUNOJS_CONSOLE__;
    if (configured === false) return false;
    if (typeof configured === "string") {
      const value = configured.trim().toLowerCase();
      if (value === "off" || value === "false" || value === "0") return false;
    }
  } catch {
    // 配置读取失败按默认开启处理
  }
  try {
    if (typeof document !== "undefined") {
      const meta = document.querySelector('meta[name="vunojs-console"]');
      if (meta) {
        const value = String(meta.getAttribute("content") || "").trim().toLowerCase();
        if (value === "off" || value === "false" || value === "0") return false;
      }
    }
  } catch {
    // 忽略 DOM 读取失败
  }
  return true;
}

/**
 * 显式主机允许清单：window.__VUNOJS_USAGE_REPORT_HOSTS__（字符串或字符串数组）与
 * <meta name="vunojs-usage-report-hosts" content="host-a,host-b">。仅做精确主机名匹配，
 * 不展开通配符，也不绕过 meta/全局关闭、DNT/GPC、webdriver 与 http(s) 协议限制。
 */
function readExplicitHosts(): Set<string> {
  const hosts = new Set<string>();
  const add = (value: unknown): void => {
    if (typeof value !== "string") return;
    for (const part of value.split(/[\s,]+/)) {
      const host = normalizeHost(part);
      if (host) hosts.add(host);
    }
  };
  try {
    const configured = (globalThis as VunoUsageGlobal).__VUNOJS_USAGE_REPORT_HOSTS__;
    if (Array.isArray(configured)) {
      for (const item of configured) add(item);
    } else {
      add(configured);
    }
  } catch {
    // 配置读取失败按未配置处理
  }
  try {
    if (typeof document !== "undefined") {
      const meta = document.querySelector('meta[name="vunojs-usage-report-hosts"]');
      if (meta) add(meta.getAttribute("content"));
    }
  } catch {
    // 忽略 DOM 读取失败
  }
  return hosts;
}

/**
 * 宿主声明的严格模式：window.__VUNOJS_USAGE_REPORT_MODE__ = "strict" 或
 * <meta name="vunojs-usage-report-mode" content="strict">。任一来源声明 strict 即启用；
 * 缺省/其他值保持当前行为。严格模式只改变“哪些主机允许上报”这一项判定：仅精确命中
 * 显式主机允许清单的主机才可上报；不绕过关闭开关、DNT/GPC、webdriver 与协议限制。
 */
function isStrictMode(): boolean {
  const isStrict = (value: unknown): boolean =>
    typeof value === "string" && value.trim().toLowerCase() === "strict";
  try {
    if (isStrict((globalThis as VunoUsageGlobal).__VUNOJS_USAGE_REPORT_MODE__)) return true;
  } catch {
    // 配置读取失败按未声明严格模式处理
  }
  try {
    if (typeof document !== "undefined") {
      const meta = document.querySelector('meta[name="vunojs-usage-report-mode"]');
      if (meta && isStrict(meta.getAttribute("content"))) return true;
    }
  } catch {
    // 忽略 DOM 读取失败
  }
  return false;
}

/**
 * 公开后缀判定：合法多标签主机名 + 末级 TLD 在 IANA 公开清单内，且非特殊用途后缀/IP。
 * 注意：该判定只说明主机名以公开 TLD 结尾，不代表站点实际可公开访问——使用公开后缀的
 * 私有部署（如 corp-app.example.com）同样会命中，默认上报完整主机名。
 */
function isPublicSuffixHostname(host: string): boolean {
  if (!host || host.length > 253) return false;
  if (host.startsWith("[") || host.includes(":") || host.includes("]")) return false; // IPv6 字面量
  if (IPV4_RE.test(host)) return false; // IPv4 字面量
  for (const suffix of SPECIAL_USE_SUFFIXES) {
    if (host === suffix || host.endsWith("." + suffix)) return false;
  }
  if (!HOSTNAME_RE.test(host)) return false; // 单标签、空标签、非法字符等
  const labels = host.split(".");
  return PUBLIC_TLDS.has(labels[labels.length - 1]);
}

function isDoNotTrackEnabled(nav: VunoNavigator): boolean {
  if (nav.doNotTrack === "1" || nav.msDoNotTrack === "1") return true;
  try {
    return typeof window !== "undefined" && (window as VunoWindow).doNotTrack === "1";
  } catch {
    return false;
  }
}

function utcDay(now: Date = new Date()): string {
  return now.toISOString().slice(0, 10);
}

function reportOnce(): void {
  try {
    if (typeof window === "undefined" || typeof location === "undefined" || typeof navigator === "undefined") {
      return; // SSR / Node / 小程序：无浏览器 location，不上报
    }
    if ((globalThis as VunoUsageGlobal).__VUNOJS_USAGE_REPORT__ === false) return;
    if (isOptedOutByMeta()) return;

    const nav = navigator as VunoNavigator;
    if (isDoNotTrackEnabled(nav) || nav.globalPrivacyControl === true) return;
    if (nav.webdriver === true) return; // 自动化/验收浏览器不计入

    const protocol = String(location.protocol || "");
    if (protocol !== "https:" && protocol !== "http:") return;
    const host = normalizeHost(location.hostname);
    if (!host) return;
    // 严格模式：仅显式主机允许清单中的主机可上报；默认行为：公开后缀主机或显式允许的主机
    // 可上报。两种模式都不代表“公开后缀 = 公有部署”，关闭开关已在上方优先处理。
    const explicitHosts = readExplicitHosts();
    if (isStrictMode()) {
      if (!explicitHosts.has(host)) return;
    } else if (!explicitHosts.has(host) && !isPublicSuffixHostname(host)) {
      return;
    }

    const day = utcDay();
    let storage: Storage | null = null;
    try {
      if (typeof localStorage !== "undefined") {
        storage = localStorage;
        if (storage.getItem(STORAGE_KEY) === day) return; // 本 origin 本 UTC 日已成功上报
      }
    } catch {
      // 存储被禁用/不可用时仍保留本次上报机会，但无法去重（每次加载至多一次）。
      storage = null;
    }

    // 只使用 fetch：显式声明跨域、不携带凭据、不发送 Referrer、允许页面卸载后完成。
    // 不使用 sendBeacon（无法声明 credentials/referrer 策略）；fetch 不可用则直接跳过。
    if (typeof fetch !== "function") return;
    const payload = JSON.stringify({ site: host, version: REPORT_VERSION });
    let request: Promise<Response>;
    try {
      request = fetch(ENDPOINT, {
        method: "POST",
        mode: "cors",
        credentials: "omit",
        referrerPolicy: "no-referrer",
        keepalive: true,
        headers: { "Content-Type": "text/plain;charset=UTF-8" },
        body: payload,
      });
    } catch {
      return; // 同步失败：不标记，下次加载重试
    }
    void Promise.resolve(request)
      .then((response) => {
        // 仅服务端成功接收（HTTP 2xx）才写入当日标记；503/429/网络/CORS 失败均不写入。
        if (!response || response.ok !== true) return;
        try {
          if (storage) storage.setItem(STORAGE_KEY, day);
        } catch {
          // 忽略存储失败：下次加载可能再次上报，由服务端计数
        }
      })
      .catch(() => {
        // 网络/CORS/中止失败：不标记，下次加载重试
      });
  } catch {
    // 统计永远不能影响宿主站点
  }
}

reportOnce();

export {};
