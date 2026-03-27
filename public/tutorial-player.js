;(function (global) {
  'use strict'

  // ─── スタイル ──────────────────────────────────────────────────────────────
  var STYLES = `
    #tp-overlay {
      position: fixed; inset: 0; background: rgba(0,0,0,0.55);
      z-index: 99998; pointer-events: none;
    }
    #tp-spotlight {
      position: absolute;
      border-radius: 6px;
      box-shadow: 0 0 0 9999px rgba(0,0,0,0.55);
      pointer-events: none;
      z-index: 99999;
      transition: all 0.25s ease;
    }
    #tp-widget {
      position: fixed; bottom: 24px; right: 24px;
      width: 320px; z-index: 100000;
      font-family: "Noto Sans JP", -apple-system, sans-serif;
      font-size: 14px;
    }
    #tp-card {
      background: #ffffff; border-radius: 16px;
      box-shadow: 0 8px 32px rgba(0,0,0,0.18);
      overflow: hidden;
    }
    #tp-header {
      background: #1d6fd8; color: #fff;
      padding: 10px 14px; display: flex; align-items: center; gap: 8px;
    }
    #tp-avatar {
      width: 28px; height: 28px; border-radius: 50%;
      background: rgba(255,255,255,0.25);
      display: flex; align-items: center; justify-content: center;
      font-size: 12px; font-weight: 700; flex-shrink: 0;
    }
    #tp-title { font-size: 13px; font-weight: 600; flex: 1; }
    #tp-progress { font-size: 11px; opacity: 0.8; }
    #tp-close {
      width: 22px; height: 22px; border-radius: 50%;
      background: rgba(255,255,255,0.2); border: none; cursor: pointer;
      color: #fff; font-size: 14px; display: flex; align-items: center;
      justify-content: center; padding: 0; line-height: 1;
    }
    #tp-close:hover { background: rgba(255,255,255,0.35); }
    #tp-body { padding: 14px 16px 12px; }
    #tp-message {
      line-height: 1.6; color: #1e293b; margin: 0 0 12px;
      white-space: pre-wrap;
    }
    #tp-selector-hint {
      font-size: 11px; color: #94a3b8; margin-bottom: 10px;
      font-family: monospace;
    }
    #tp-waiting {
      font-size: 12px; color: #64748b; margin-bottom: 10px;
      font-style: italic;
    }
    #tp-footer { display: flex; justify-content: flex-end; gap: 8px; }
    #tp-btn-next {
      background: #1d6fd8; color: #fff; border: none;
      padding: 7px 18px; border-radius: 8px; font-size: 13px;
      font-weight: 600; cursor: pointer; transition: background 0.15s;
    }
    #tp-btn-next:hover { background: #1558b0; }
    #tp-btn-next:disabled {
      background: #94a3b8; cursor: default;
    }
    #tp-progress-bar-wrap {
      height: 3px; background: #e2e8f0;
    }
    #tp-progress-bar {
      height: 100%; background: #1d6fd8; transition: width 0.3s ease;
    }
  `

  // ─── 状態 ──────────────────────────────────────────────────────────────────
  var state = {
    tutorial: null,
    index: 0,
    listeners: [],
  }

  // ─── DOM構築 ───────────────────────────────────────────────────────────────
  function inject() {
    var style = document.createElement('style')
    style.id = 'tp-styles'
    style.textContent = STYLES
    document.head.appendChild(style)

    var widget = document.createElement('div')
    widget.id = 'tp-widget'
    widget.innerHTML = `
      <div id="tp-card">
        <div id="tp-progress-bar-wrap"><div id="tp-progress-bar"></div></div>
        <div id="tp-header">
          <div id="tp-avatar">ガイド</div>
          <span id="tp-title">チュートリアル</span>
          <span id="tp-progress"></span>
          <button id="tp-close" aria-label="閉じる">×</button>
        </div>
        <div id="tp-body">
          <p id="tp-message"></p>
          <p id="tp-selector-hint" style="display:none"></p>
          <p id="tp-waiting" style="display:none"></p>
          <div id="tp-footer">
            <button id="tp-btn-next">次へ →</button>
          </div>
        </div>
      </div>
    `
    document.body.appendChild(widget)

    document.getElementById('tp-close').addEventListener('click', destroy)
    document.getElementById('tp-btn-next').addEventListener('click', function () {
      advance()
    })
  }

  // ─── スポットライト ────────────────────────────────────────────────────────
  function showSpotlight(el) {
    removeSpotlight()
    var rect = el.getBoundingClientRect()
    var pad = 6
    var spot = document.createElement('div')
    spot.id = 'tp-spotlight'
    spot.style.top = (rect.top + window.scrollY - pad) + 'px'
    spot.style.left = (rect.left + window.scrollX - pad) + 'px'
    spot.style.width = (rect.width + pad * 2) + 'px'
    spot.style.height = (rect.height + pad * 2) + 'px'
    document.body.appendChild(spot)

    // 暗幕オーバーレイ
    if (!document.getElementById('tp-overlay')) {
      var ov = document.createElement('div')
      ov.id = 'tp-overlay'
      document.body.appendChild(ov)
    }
  }

  function removeSpotlight() {
    var spot = document.getElementById('tp-spotlight')
    if (spot) spot.remove()
    var ov = document.getElementById('tp-overlay')
    if (ov) ov.remove()
  }

  // ─── ステップ描画 ──────────────────────────────────────────────────────────
  function render() {
    var steps = state.tutorial.steps
    var step = steps[state.index]
    var total = steps.length

    // 進捗
    document.getElementById('tp-progress').textContent = (state.index + 1) + ' / ' + total
    document.getElementById('tp-progress-bar').style.width = ((state.index + 1) / total * 100) + '%'
    document.getElementById('tp-title').textContent = state.tutorial.name || 'チュートリアル'

    // メッセージ
    document.getElementById('tp-message').textContent = step.message || ''

    // セレクタヒント
    var hint = document.getElementById('tp-selector-hint')
    if (step.selector) {
      hint.textContent = '対象: ' + step.selector
      hint.style.display = 'block'
    } else {
      hint.style.display = 'none'
    }

    // 待機表示
    var waiting = document.getElementById('tp-waiting')
    var btn = document.getElementById('tp-btn-next')
    if (step.type === 'wait-click' || step.type === 'wait-input') {
      waiting.textContent = step.type === 'wait-click' ? '👆 要素をクリックしてください' : '⌨️ 入力してください'
      waiting.style.display = 'block'
      btn.style.display = 'none'
    } else {
      waiting.style.display = 'none'
      btn.style.display = 'inline-block'
      btn.textContent = state.index === total - 1 ? '完了 ✓' : '次へ →'
      btn.disabled = false
    }

    // ハイライト
    removeSpotlight()
    if (step.selector) {
      var target = document.querySelector(step.selector)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' })
        showSpotlight(target)

        // wait系: イベント登録
        if (step.type === 'wait-click' || step.type === 'wait-input') {
          var evName = step.type === 'wait-click' ? 'click' : 'input'
          function handler() {
            target.removeEventListener(evName, handler)
            advance()
          }
          target.addEventListener(evName, handler)
          state.listeners.push({ el: target, ev: evName, fn: handler })
        }
      }
    }
  }

  // ─── 進む ──────────────────────────────────────────────────────────────────
  function advance() {
    clearListeners()
    if (state.index < state.tutorial.steps.length - 1) {
      state.index++
      render()
    } else {
      destroy()
    }
  }

  function clearListeners() {
    state.listeners.forEach(function (l) {
      l.el.removeEventListener(l.ev, l.fn)
    })
    state.listeners = []
  }

  // ─── 公開API ───────────────────────────────────────────────────────────────
  function init(tutorial) {
    if (!tutorial || !Array.isArray(tutorial.steps) || tutorial.steps.length === 0) {
      console.warn('[TutorialPlayer] steps が空です')
      return
    }
    destroy() // 既存を破棄
    state.tutorial = tutorial
    state.index = 0
    state.listeners = []
    inject()
    render()
  }

  function destroy() {
    clearListeners()
    removeSpotlight()
    ;['tp-widget', 'tp-styles'].forEach(function (id) {
      var el = document.getElementById(id)
      if (el) el.remove()
    })
    state.tutorial = null
  }

  global.TutorialPlayer = { init: init, destroy: destroy }
})(window)
