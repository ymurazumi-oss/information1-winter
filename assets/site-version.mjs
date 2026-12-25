// 公開する版の番号と更新日時はここで管理する。
export const SITE_VERSION={id:'2026.12.25.1',updatedAt:'2026-12-25T17:33:00+09:00'};
const footer=document.getElementById('site-version');
if(footer){const date=new Date(SITE_VERSION.updatedAt);const parts=Object.fromEntries(new Intl.DateTimeFormat('ja-JP',{timeZone:'Asia/Tokyo',year:'numeric',month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(date).map(x=>[x.type,x.value]));footer.textContent=`Version ${SITE_VERSION.id}｜更新：${parts.year}年${parts.month}月${parts.day}日 ${parts.hour}:${parts.minute}`;}
