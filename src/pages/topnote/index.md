---
layout: ../../layouts/Doc.astro
title: TopNote
project: TopNote
subtitle: 다른 창을 클릭해도 뒤로 사라지지 않는 Windows용 메모 앱
description: 항상 맨 위에 떠 있는 Windows용 메모 앱 TopNote 소개
status: done
support: active
ai: true
stack: [Electron, JavaScript, node:test]
tabs:
  - { label: 소개, href: /topnote/ }
  - { label: 사용법, href: /topnote/guide/ }
links:
  - { label: 다운로드 (최신 버전), href: 'https://github.com/DaewonGithup/TopNote/releases/latest' }
  - { label: GitHub, href: 'https://github.com/DaewonGithup/TopNote' }
---

## 만든 이유

브라우저를 전체화면으로 보거나 다른 프로그램을 쓰다 보면 메모 창이 뒤로 숨어 버립니다. 할 일이나 참고할 내용을 계속 보면서 작업하려면 메모가 언제나 맨 위에 있어야 했습니다. 그러면서도 뒤의 작업을 가리거나 방해하면 안 됐습니다.

## 주요 기능

- **항상 맨 위**: 전체화면 브라우저, 동영상, 폴더 위에도 메모가 남습니다.
- **클릭 통과**: 켜면 메모 위를 클릭해도 뒤의 창이 눌립니다.
- **불투명도 10~100%**: 메모 밖을 클릭하면 흐려지고, 메모를 누르면 다시 또렷해집니다.
- **여러 메모와 탭**: 탭으로 전환하고, 지운 메모는 5초 안에 되돌릴 수 있습니다.
- **자동 저장과 백업**: 입력을 멈추고 0.5초 뒤 저장하고, 직전 저장본을 따로 남깁니다.
- 다크·라이트·파스텔 테마, 글꼴과 글자 크기, 로그인 시 자동 시작, 한국어와 영어.

## 기술 스택

| 항목 | 선택 |
|---|---|
| 런타임 | Electron |
| 언어 | JavaScript (TypeScript, 번들러, 화면 프레임워크 없음) |
| 의존성 | `electron`, `electron-builder` 두 개만 |
| 테스트 | Node 기본 `node:test` |
| 배포 | 설치 없는 포터블 `.exe` (GitHub Releases) |

## 어려웠던 점과 해결

- **다른 "항상 위" 창에 가려지는 문제**: Windows에는 맨 위를 요구하는 창이 여럿 있을 수 있습니다. 가장 높은 단계(`screen-saver`)로 띄운 뒤, 포커스를 잃을 때와 보이는 동안 1초마다 맨 위를 다시 요청하도록 했습니다.
- **메모를 잃지 않기**: 저장 중에 꺼지거나 파일이 깨져도 내용이 남도록, 자동 저장에 직전 저장본 백업과 손상 복구를 함께 넣었습니다.
- **의존성 최소화**: 오래 써도 고장 나지 않게 Electron 말고는 라이브러리를 쓰지 않았습니다.

> 독점 전체화면 게임 위에는 표시를 보장할 수 없습니다. Windows가 그 화면을 따로 그리기 때문입니다.
