(() => {
  const copy = {
    ko: { title:'12월, 나의 결을 만나는 시간', dates:['12/19 (토)','12/20 (일)'], craft:'나전 체험', round:'회', booking:'나전 체험은 회당 1시간, 사전예약 15명입니다. 남은 자리는 현장 워크인으로 접수할 수 있습니다.', gTitle:'12/20 (일) 가야금', music:'가야금 연주', musicHelp:'나전 체험 시간 동안 작업대 옆에서 가야금을 연주합니다.', taste:'가야금 체험', tasteHelp:'나전 체험과 별도로 운영합니다. 무료 · 1인 10분 · 현장 선착순 · 인원 미정', code:'이 페이지는 도안 준비용입니다. 도안 코드 저장만으로 체험이 예약되지 않습니다.', time:'시간', program:'프로그램' },
    en: { title:'Discover your own grain this December', dates:['Dec 19 (Sat)','Dec 20 (Sun)'], craft:'Mother-of-pearl workshop', round:'Session', booking:'Each craft session lasts one hour, with 15 advance-reservation places. Remaining places are available for walk-ins.', gTitle:'Gayageum on Dec 20 (Sun)', music:'Live gayageum', musicHelp:'A gayageum player performs beside the tables while you craft.', taste:'Try the gayageum', tasteHelp:'Runs separately from the craft workshop. Free · 10 minutes per person · First come, first served on site · Capacity TBD', code:'This page prepares your design. Saving a design code does not reserve a workshop place.', time:'Time', program:'Programme' },
    ja: { title:'12月、私のかたちに出会う時間', dates:['12/19（土）','12/20（日）'], craft:'螺鈿体験', round:'回', booking:'螺鈿体験は各回1時間、事前予約15名です。空きがある場合は当日受付も可能です。', gTitle:'12/20（日）カヤグム', music:'カヤグム演奏', musicHelp:'螺鈿体験の間、作業台のそばでカヤグムを演奏します。', taste:'カヤグム体験', tasteHelp:'螺鈿体験とは別に行います。無料 · 1人10分 · 当日先着順 · 人数未定', code:'このページはデザインの準備用です。コードの保存だけでは体験予約は完了しません。', time:'時間', program:'プログラム' },
    zh: { title:'十二月，遇見我的紋理', dates:['12/19（六）','12/20（日）'], craft:'螺鈿體驗', round:'場', booking:'螺鈿體驗每場1小時，開放15名事前預約。剩餘名額可於現場報名。', gTitle:'12/20（日）伽倻琴', music:'伽倻琴演奏', musicHelp:'螺鈿體驗進行時，演奏者在工作桌旁現場演奏伽倻琴。', taste:'伽倻琴體驗', tasteHelp:'與螺鈿體驗分開進行。免費 · 每人10分鐘 · 現場先到先體驗 · 人數未定', code:'此頁用於準備設計。儲存設計代碼並不代表已預約體驗。', time:'時間', program:'活動' }
  };
  const slots = ['11:00–12:00','13:00–14:00','15:00–16:00','17:00–18:00'];
  function render() {
    const lang = document.querySelector('[data-lang][aria-pressed="true"]')?.dataset.lang || 'ko';
    const t = copy[lang] || copy.ko;
    const label = n => lang === 'en' ? `${t.craft} ${t.round} ${n}` : `${t.craft} ${['ja','zh'].includes(lang)?'第':''}${n}${t.round}`;
    document.querySelectorAll('.event-schedule').forEach(el => {
      el.innerHTML = `<h2 id="schedule-title">${t.title}</h2><p class="schedule-booking">${t.booking}</p><div class="schedule-days">${t.dates.map(date => `<section class="schedule-day"><h3>${date}</h3><table><caption class="schedule-sr">${date}</caption><thead><tr><th scope="col">${t.time}</th><th scope="col">${t.program}</th></tr></thead><tbody>${slots.map((time,i) => `<tr data-program="craft"><th scope="row">${time}</th><td>${label(i+1)}</td></tr>`).join('')}</tbody></table></section>`).join('')}</div><section class="schedule-gayageum"><h3>${t.gTitle}</h3><dl><div data-program="music"><dt>${t.music}</dt><dd>${t.musicHelp}</dd></div><div data-program="taste"><dt>${t.taste}</dt><dd>${t.tasteHelp}</dd></div></dl></section><p class="schedule-code">${t.code}</p>`;
    });
  }
  render();
  document.querySelectorAll('[data-lang]').forEach(button => button.addEventListener('click', () => queueMicrotask(render)));
})();
