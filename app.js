const $ = (selector) => document.querySelector(selector);
const labels = { academy: '학원', beauty: '미용·피부샵', realestate: '부동산', repair: '자동차 정비' };
const industryDefaults = { academy: [75, 55, 350000], beauty: [125, 60, 90000], realestate: [35, 35, 3500000], repair: [75, 65, 180000] };
const inquiryChoices = [[0, 10], [11, 20], [21, 50], [51, 100], [101, 150], [151, 200]];
const won = (number) => new Intl.NumberFormat('ko-KR', { style: 'currency', currency: 'KRW', maximumFractionDigits: 0 }).format(number);
const setInquiryChoice = (number) => {
  const range = inquiryChoices.find(([min, max]) => number >= min && number <= max) || inquiryChoices.at(-1);
  $('#inquiries').value = `${range[0]}-${range[1]}`;
};
const queryIndustry = new URLSearchParams(location.search).get('industry');
if (labels[queryIndustry]) {
  $('#industry').value = queryIndustry;
  const [inquiries, conversion, value] = industryDefaults[queryIndustry];
  setInquiryChoice(inquiries); $('#conversion').value = conversion; $('#value').value = value;
}

$('#industry').addEventListener('change', (event) => {
  const [inquiries, conversion, value] = industryDefaults[event.target.value];
  setInquiryChoice(inquiries); $('#conversion').value = conversion; $('#value').value = value;
});

$('#calculator').addEventListener('submit', (event) => {
  event.preventDefault();
  const industry = $('#industry').value;
  const [minInquiries, maxInquiries] = $('#inquiries').value.split('-').map(Number);
  const conversion = Number($('#conversion').value) / 100;
  const value = Number($('#value').value);
  const error = $('#calculator-error');
  if (Number.isNaN(minInquiries) || Number.isNaN(maxInquiries) || value < 1000 || conversion < 0 || conversion > 1) {
    error.classList.remove('hidden');
    return;
  }
  error.classList.add('hidden');
  const lostCustomers = (inquiries) => Math.round(inquiries * (1 - conversion));
  const minLostCustomers = lostCustomers(minInquiries);
  const maxLostCustomers = lostCustomers(maxInquiries);
  const minLostRevenue = minLostCustomers * value;
  const maxLostRevenue = maxLostCustomers * value;
  const lowRecovery = Math.round(minLostRevenue * .35);
  const highRecovery = Math.round(maxLostRevenue * .55);
  $('#industry-name').textContent = labels[industry];
  $('#lost-revenue').textContent = `${won(minLostRevenue)} ~ ${won(maxLostRevenue)}`;
  $('#lost-customers').textContent = `${minLostCustomers} ~ ${maxLostCustomers}명`;
  $('#recoverable').textContent = `${won(lowRecovery)} ~ ${won(highRecovery)} / 월`;
  $('#lead-industry').value = labels[industry];
  $('#lead-loss').value = `${won(minLostRevenue)} ~ ${won(maxLostRevenue)}`;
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
