/* Optional measurement only; no analytics on private or file-processing tools. */
(()=>{'use strict';
const KEY='samiPrivacyV2',ID='G-DLMHG38G8P',adsAvailable=document.currentScript?.dataset.ads==='yes';
let prefs={analytics:false,ads:false},saved=false,gaStarted=false,adsStarted=false;
try{const p=JSON.parse(localStorage.getItem(KEY)||'null');if(p&&typeof p.analytics==='boolean'&&typeof p.ads==='boolean'){prefs=p;saved=true}}catch{}
window['ga-disable-'+ID]=!prefs.analytics;
window.samiAnalyticsAllowed=()=>prefs.analytics;
const notify=()=>window.dispatchEvent(new CustomEvent('sami:analytics-consent',{detail:{allowed:prefs.analytics}}));
function start(){
 if(prefs.analytics&&!gaStarted){gaStarted=true;window['ga-disable-'+ID]=false;window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};
 const page_location=location.origin+location.pathname;
 window.gtag('js',new Date());window.gtag('config',ID,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location,page_referrer:''});
 window.gtag('event','page_view',{page_location,page_referrer:''});
 const g=document.createElement('script');g.async=true;g.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.append(g)}
 if(adsAvailable&&prefs.ads&&!adsStarted){adsStarted=true;const a=document.createElement('script');a.async=true;a.crossOrigin='anonymous';a.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1253642490606478';document.head.append(a)}
 notify();
}
const css=document.createElement('style');css.textContent='#samiPrivacyBox{position:fixed;z-index:99999;bottom:12px;left:12px;right:12px;margin:auto;max-width:570px;background:#15142b;color:#f8f7ff;border:1px solid #7565cc;border-radius:15px;box-shadow:0 12px 40px #0009;padding:15px;font:14px/1.45 system-ui,sans-serif;text-align:left}#samiPrivacyBox[hidden]{display:none!important}#samiPrivacyBox h2{font:700 17px/1.2 system-ui;margin:0 0 6px;color:#fff}#samiPrivacyBox p{margin:5px 0 8px;color:#e1dff5}#samiPrivacyBox label{display:flex;gap:9px;align-items:center;color:#eee;margin:5px 0}#samiPrivacyBox input{width:18px;height:18px;margin:0;accent-color:#8675ff}#samiPrivacyBox .privacyActions{display:flex;gap:8px;flex-wrap:wrap;margin-top:9px}#samiPrivacyBox button,#samiPrivacySettings{font:600 13px system-ui;cursor:pointer;padding:9px 12px;border-radius:9px;background:#25223e;color:#f6f3ff;border:1px solid #8476d6}#samiPrivacyBox button.primary{background:#7758e8}#samiPrivacyBox a{color:#c5baff}#samiPrivacySettings{display:block;margin:14px auto 18px}';document.head.append(css);
const box=document.createElement('aside');box.id='samiPrivacyBox';box.setAttribute('aria-label','Privacy preferences');box.hidden=true;
box.innerHTML='<h2>Privacy preferences</h2><p>Optional analytics helps us measure site usage. Advertising is separate. You can decline either without affecting the site.</p><label><input type="checkbox" id="samiAnalyticsChoice"> Allow analytics</label><label><input type="checkbox" id="samiAdsChoice"> Allow advertising</label><p><a href="/privacy.html">Privacy policy</a></p><div class="privacyActions"><button type="button" class="primary" id="samiPrivacySave">Save choices</button><button type="button" id="samiPrivacyDecline">Decline all</button></div>';document.body.append(box);
const settings=document.createElement('button');settings.id='samiPrivacySettings';settings.type='button';settings.textContent='Privacy settings';document.body.append(settings);
function show(){box.querySelector('#samiAnalyticsChoice').checked=prefs.analytics;box.querySelector('#samiAdsChoice').checked=prefs.ads;box.hidden=false}
function save(next){const reload=(gaStarted&&!next.analytics)||(adsStarted&&!next.ads);prefs=next;saved=true;try{localStorage.setItem(KEY,JSON.stringify(prefs))}catch{}window['ga-disable-'+ID]=!prefs.analytics;box.hidden=true;if(reload){notify();location.reload();return}start()}
box.querySelector('#samiPrivacySave').onclick=()=>save({analytics:box.querySelector('#samiAnalyticsChoice').checked,ads:box.querySelector('#samiAdsChoice').checked});
box.querySelector('#samiPrivacyDecline').onclick=()=>save({analytics:false,ads:false});settings.onclick=show;
start();if(!saved)show();
})();
