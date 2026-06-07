const sourceZone = document.getElementById('sourceZone');
const targetZone = document.getElementById('targetZone');
const timeInput = document.getElementById('timeInput');
const convertButton = document.getElementById('convertButton');
const result = document.getElementById('result');

const timeZones = [
  { label: 'UTC', value: 'UTC' },
  { label: 'New York (America/New_York)', value: 'America/New_York' },
  { label: 'London (Europe/London)', value: 'Europe/London' },
  { label: 'Berlin (Europe/Berlin)', value: 'Europe/Berlin' },
  { label: 'Tokyo (Asia/Tokyo)', value: 'Asia/Tokyo' },
  { label: 'Sydney (Australia/Sydney)', value: 'Australia/Sydney' },
  { label: 'São Paulo (America/Sao_Paulo)', value: 'America/Sao_Paulo' },
  { label: 'Delhi (Asia/Kolkata)', value: 'Asia/Kolkata' },
  { label: 'Dubai (Asia/Dubai)', value: 'Asia/Dubai' },
  { label: 'Los Angeles (America/Los_Angeles)', value: 'America/Los_Angeles' }
];

function populateZones() {
  timeZones.forEach(zone => {
    const sourceOption = document.createElement('option');
    sourceOption.textContent = zone.label;
    sourceOption.value = zone.value;
    sourceZone.appendChild(sourceOption);

    const targetOption = document.createElement('option');
    targetOption.textContent = zone.label;
    targetOption.value = zone.value;
    targetZone.appendChild(targetOption);
  });

  sourceZone.value = 'UTC';
  targetZone.value = 'Europe/London';
}

function convertTime() {
  const timeValue = timeInput.value;
  if (!timeValue) {
    result.textContent = 'Please enter a time to convert.';
    return;
  }

  const [hours, minutes] = timeValue.split(':').map(Number);
  const source = sourceZone.value;
  const target = targetZone.value;

  const date = new Date();
  date.setHours(hours, minutes, 0, 0);

  const sourceOptions = { timeZone: source, hour: '2-digit', minute: '2-digit', hour12: false };
  const targetOptions = { timeZone: target, hour: '2-digit', minute: '2-digit', hour12: false };

  const sourceString = new Intl.DateTimeFormat('en-US', sourceOptions).format(date);
  const targetString = new Intl.DateTimeFormat('en-US', targetOptions).format(date);

  result.innerHTML = `
    <p><strong>Source time (${source}):</strong> ${sourceString}</p>
    <p><strong>Converted time (${target}):</strong> ${targetString}</p>
  `;
}

populateZones();
convertButton.addEventListener('click', convertTime);
