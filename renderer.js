window.addEventListener('DOMContentLoaded', () => {
  const versions = window.electronAPI.getVersions();
  const list = document.getElementById('versions');

  const items = [
    { label: 'Electron', value: versions.electron },
    { label: 'Chrome', value: versions.chrome },
    { label: 'Node', value: versions.node },
  ];

  for (const item of items) {
    const li = document.createElement('li');
    li.innerHTML = `${item.label} <span>v${item.value}</span>`;
    list.appendChild(li);
  }

  const chatToggle = document.getElementById('chat-toggle');

  chatToggle.addEventListener('click', () => {
    chatToggle.classList.toggle('active');
    window.electronAPI.toggleChat();
  });
});
