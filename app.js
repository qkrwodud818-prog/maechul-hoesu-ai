const $ = (selector) => document.querySelector(selector);
const labels = { academy: '학원', beauty: '미용·피부샵', realestate: '부동산', repair: '자동차 정비' };
const industryDefaults = { academy: [100, 55, 350000], beauty: [120, 60, 90000], realestate: [45, 35, 3500000], repair: [85, 65, 180000] };
const won = (number) => new Intl.NumberFormat('ko-KR', { style: 'currency', currency: 'KRW', maximumFractionDigits: 0 }).format(number);
const queryIndustry = new URLSearchParams(location.search).get('industry');
if (labels[queryIndustry]) {
  $('#industry').value = queryIndustry;
  const [inquiries, conversion, value] = industryDefaults[queryIndustry];
  $('#inquiries').value = inquiries; $('#conversion').value = conversion; $('#value').value = value;
}

$('#industry').addEventListener('change', (event) => {
  const [inquiries, conversion, value] = industryDefaults[event.target.value];
  $('#inquiries').value = inquiries; $('#conversion').value = conversion; $('#value').value = value;
});

document.querySelectorAll('[data-inquiries]').forEach((button) => {
  button.addEventListener('click', () => { $('#inquiries').value = button.dataset.inquiries; });
});

$('#use-average').addEventListener('click', () => {
  const [inquiries, conversion, value] = industryDefaults[$('#industry').value];
  $('#inquiries').value = inquiries; $('#conversion').value = conversion; $('#value').value = value;
});

$('#calculator').addEventListener('submit', (event) => {
  event.preventDefault();
  const industry = $('#industry').value;
  const inquiries = Number($('#inquiries').value);
  const conversion = Number($('#conversion').value) / 100;
  const value = Number($('#value').value);
  if (!inquiries || value < 1000 || conversion < 0 || conversion > 1) return;
  // Conservative estimate: 35% of people who did not reserve could be recovered with quicker replies and follow-up.
  const missedCustomers = Math.max(1, Math.round(inquiries * (1 - conversion) * .35));
  const lostRevenue = missedCustomers * value;
  const lowRecovery = Math.round(lostRevenue * .35);
  const highRecovery = Math.round(lostRevenue * .55);
  $('#industry-name').textContent = labels[industry];
  $('#lost-revenue').textContent = won(lostRevenue);
  $('#lost-customers').textContent = `${missedCustomers}명`;
  $('#recoverable').textContent = `${won(lowRecovery)} ~ ${won(highRecovery)} / 월`;
  $('#lead-industry').value = labels[industry];
  $('#lead-loss').value = won(lostRevenue);
  $('#result').classList.remove('hidden');
  $('#result').scrollIntoView({ behavior: 'smooth', block: 'start' });
});

const dialog = $('#lead-dialog');
$('#open-lead').addEventListener('click', () => dialog.showModal());
$('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
$('#lead-form').addEventListener('submit', (event) => {
  if (event.currentTarget.action.includes('YOUR_EMAIL@example.com')) {
    event.preventDefault();
    alert('먼저 index.html의 YOUR_EMAIL@example.com을 신청 결과를 받을 이메일 주소로 바꿔주세요.');
  }
});
