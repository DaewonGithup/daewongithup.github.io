export const site = {
  name: 'DaewonGithup',
  intro: '라즈베리파이·ESP32로 물건을 만들고, 필요한 소프트웨어는 AI 에이전트와 제가 함께 짭니다.',
  sub: '여기서 제가 만든 것들을 보고, 쓰는 법을 익혀 갈 수 있어요.',
  github: 'https://github.com/DaewonGithup',
  discussions: 'https://github.com/DaewonGithup/daewongithup.github.io/discussions',
};

// status: done | wip | planned. support: active | ended, shown only when status is done
export const software = [
  {
    slug: 'topnote',
    title: 'TopNote',
    subtitle: 'Windows 항상 위 메모',
    summary: '다른 창을 클릭해도 뒤로 사라지지 않고 맨 위에 떠 있는 Windows용 메모 앱.',
    status: 'done',
    support: 'active',
    ai: true,
    stack: ['Electron', 'JavaScript'],
    image: '/images/topnote/icon.png',
    fit: 'contain', // shortcut: app icon until a real screenshot exists, then drop this
    links: { guide: '/topnote/guide/' },
  },
  {
    slug: 'mqtt-share',
    title: '로컬 와이파이 파일·메시지 공유',
    subtitle: 'MQTT-WebSocket',
    summary: '같은 와이파이에 있는 사람끼리 브라우저만으로 파일과 메시지를 주고받고, 끝나면 모두 지웁니다.',
    status: 'done',
    support: 'active',
    ai: true,
    stack: ['Node.js', 'MQTT', 'WebSocket'],
    image: '/images/mqtt-share/host.webp',
    links: { guide: '/mqtt-share/guide/' },
  },
  {
    slug: 'little-bolt',
    title: 'Little Bolt',
    subtitle: '리틀 볼트 · Steam 출시 예정',
    summary: '사막 행성에서 태양광과 전기로 문명을 다시 세우는 쿼터뷰 3D 개척 게임.',
    status: 'wip',
    ai: true,
    stack: ['three.js', 'JavaScript'],
    image: '/images/little-bolt/cover.webp',
    links: { updates: '/little-bolt/updates/' },
  },
];

export const hardware = [
  { title: '스마트워치', summary: '작은 화면과 센서를 손목에 올린 직접 만든 시계.', status: 'planned' },
  { title: '거리 인식 자동 열림 쓰레기통', summary: '손이 가까워지면 뚜껑이 저절로 열리는 쓰레기통.', status: 'planned' },
  { title: '표정이 바뀌는 전자 키링', summary: '주변 환경에 따라 화면 속 표정이 바뀌는 키링.', status: 'planned' },
];

export const statusLabel = { done: '완료', wip: '진행 중', planned: '계획 중' };
export const supportLabel = { active: '업데이트 지원', ended: '업데이트 종료' };
