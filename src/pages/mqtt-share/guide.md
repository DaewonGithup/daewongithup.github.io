---
layout: ../../layouts/Doc.astro
title: 로컬 와이파이 공유 사용법
project: 로컬 와이파이 공유
subtitle: 호스트 한 명이 켜고, 나머지는 브라우저로 들어옵니다
description: 로컬 와이파이 파일·메시지 공유 설치와 사용법, 자주 묻는 질문
status: done
support: active
ai: true
stack: [Windows, macOS, Linux]
tabs:
  - { label: 소개, href: /mqtt-share/ }
  - { label: 사용법, href: /mqtt-share/guide/ }
links:
  - { label: 다운로드 (최신 버전), href: 'https://github.com/DaewonGithup/MQTT-WebSocket/releases/latest' }
  - { label: 질문·버그 신고, href: 'https://github.com/DaewonGithup/MQTT-WebSocket/issues' }
---

> **먼저 Node.js가 필요합니다.** 호스트 PC에만 [Node.js](https://nodejs.org)(LTS 버전)를 설치하세요. 참여자는 아무것도 설치하지 않아도 됩니다.

## 1. 호스트: 실행하기

### Windows (가장 쉬운 방법)
1. 위의 **다운로드** 버튼에서 zip 파일을 받아 압축을 풉니다.
2. 폴더 안의 `MQTT-Share.exe`를 더블클릭합니다.
3. 처음 실행할 때는 필요한 부품을 자동으로 설치합니다. 잠시 기다리면 호스트 화면이 브라우저로 열립니다.

> 검은 창(터미널)을 닫으면 세션이 끝나고 내용이 모두 지워집니다. 쓰는 동안에는 닫지 마세요.

### 터미널로 실행하기 (macOS, Linux, Windows)
압축을 푼 폴더에서 다음을 실행합니다.

```bash
npm install
npm start
```

그다음 브라우저에서 `http://localhost:8080`을 엽니다.

![호스트 화면](/images/mqtt-share/host.webp)

호스트 화면에는 **토픽**, **PIN**, **접속 QR 코드**가 보입니다.

## 2. 참여자: 들어오기

1. 호스트와 **같은 와이파이**에 연결합니다.
2. 호스트 화면의 QR을 휴대폰으로 찍거나, 화면에 나온 접속 주소를 브라우저에 입력합니다.
3. 토픽과 PIN을 입력하고 들어갑니다.

![참여자 입장 화면](/images/mqtt-share/join.webp)

## 3. 메시지와 파일 주고받기

- 아래 입력 칸에 글을 쓰고 보내면 모두에게 바로 보입니다.
- **파일 보내기**로 파일을 올리면 모두에게 내려받기 링크가 나타납니다.
- 파일은 100MB까지 되고, 이미지·동영상(mp4)·PDF·문서·zip 형식만 올릴 수 있습니다.
- 올린 파일은 30분이 지나면 자동으로 지워집니다.

![메시지와 파일을 주고받는 화면](/images/mqtt-share/chat.webp)

## 4. 호스트 설정

| 설정 | 설명 | 기본값 |
|---|---|---|
| PIN 사용 | 끄면 토픽만 알면 누구나 들어옵니다. | 켜짐 |
| 토픽 자동입력 | 켜면 QR을 찍었을 때 토픽이 자동으로 채워집니다. | 꺼짐 |
| 토픽 변경 | 한글·영문·숫자·`-`·`_`로 3~40자. 바꾸면 참여자는 다시 들어와야 합니다. | 무작위 |

처음부터 토픽을 정해서 켜려면 다음처럼 실행합니다.

```bash
# macOS, Linux
TOPIC=우리반 npm start
```
```powershell
# Windows PowerShell
$env:TOPIC="우리반"; npm start
```

## 5. 끝내기

호스트 화면의 **세션 종료**를 누르거나 터미널에서 `Ctrl+C`를 누르면 세션이 끝납니다. 메시지, 토픽, 올라온 파일이 모두 지워지고 참여자 화면도 비워집니다.

## 6. 자주 묻는 질문

### 참여자가 접속이 안 돼요.
호스트와 참여자가 같은 와이파이에 있는지 확인하세요. 게스트 와이파이나 회사·학교 와이파이는 기기끼리 연결을 막아 두는 경우가 있습니다. Windows가 방화벽 허용을 물으면 **개인 네트워크**에 허용해 주세요.

### PIN을 틀려서 들어갈 수 없어요.
PIN을 5번 틀리면 1분 동안 입장이 막힙니다. 1분 뒤 다시 시도하세요.

### PowerShell에서 `npm`이 실행되지 않아요.
실행 정책 때문에 막힌 경우입니다. `npm` 대신 `npm.cmd`를 쓰세요. 예: `npm.cmd start`

### 파일이 안 올라가요.
100MB가 넘거나 허용하지 않는 형식이면 올라가지 않습니다. 여러 파일은 zip으로 묶어서 올리세요.

### 인터넷이 없어도 되나요?
네. 같은 와이파이 공유기에만 연결되어 있으면 됩니다. 다만 Node.js를 설치하고 처음 실행할 때 부품을 받는 데는 인터넷이 필요합니다.
