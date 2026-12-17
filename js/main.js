const body = document.body;
const themeToggle = document.querySelector('.theme-toggle');
const themeIcon = document.querySelector('.theme-icon');
themeToggle.addEventListener('click', () => {
  body.classList.toggle('light');
  const light = body.classList.contains('light');
  themeIcon.textContent = light ? '☾' : '☼';
  document.querySelector('meta[name="theme-color"]').content = light ? '#f2efe6' : '#111210';
});

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.desktop-nav');
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

document.getElementById('year').textContent = new Date().getFullYear();

const terminal = document.getElementById('terminal');
const terminalInput = document.getElementById('terminal-input');
const terminalOutput = document.getElementById('terminal-output');
const openTerminal = () => {
  terminal.classList.add('open');
  terminal.setAttribute('aria-hidden', 'false');
  setTimeout(() => terminalInput.focus(), 50);
};
const closeTerminal = () => {
  terminal.classList.remove('open');
  terminal.setAttribute('aria-hidden', 'true');
};
document.getElementById('terminal-open').addEventListener('click', openTerminal);
document.getElementById('terminal-close').addEventListener('click', closeTerminal);
terminal.addEventListener('click', e => { if (e.target === terminal) closeTerminal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeTerminal(); });

const commands = {
  help: 'Available commands: about, projects, experience, connect, clear, help.',
  about: 'Abdulwaris is a curious builder exploring technology, business, financial markets and creative ventures. Scroll to the About section.',
  projects: 'Current projects: Zekraft Systems, Kraft OS, 1Krafts Collections and Kraft Blueprint. Find them in the Selected Builds section.',
  experience: 'Professional experience includes customer service and loan recovery at UNITech, plus lead generation and sales outreach at Zekraft Systems.',
  connect: 'Send a note to adegbaikewaris@gmail.com — the inbox is open.',
  clear: ''
};
document.getElementById('terminal-form').addEventListener('submit', e => {
  e.preventDefault();
  const command = terminalInput.value.trim().toLowerCase();
  if (!command) return;
  const line = document.createElement('p');
  line.textContent = `visitor@abdulwaris:~$ ${command}`;
  terminalOutput.appendChild(line);
  const response = document.createElement('p');
  if (command === 'clear') terminalOutput.innerHTML = '';
  else response.textContent = commands[command] || `Command not found: ${command}. Type "help" to see available commands.`;
  if (command !== 'clear') terminalOutput.appendChild(response);
  terminalInput.value = '';
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
});
