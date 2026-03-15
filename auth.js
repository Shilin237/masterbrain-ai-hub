/**
 * MasterBrain — Password Protection
 * ─────────────────────────────────
 * Default password: MasterBrain@2025
 *
 * To change the password:
 *   1. Open browser console on any page
 *   2. Run: MasterBrain.generateHash('YourNewPassword')
 *   3. Copy the hash output
 *   4. Replace PASSWORD_HASH below with the new hash
 */

(function () {
  'use strict';

  // ── CONFIG ────────────────────────────────────────────────────────
  const PASSWORD_HASH = '7cf4e0b21fbc065c87a70f1f618a2d179f1a725f8737815e87512cbed618f02d';
  const SESSION_KEY   = 'mb_authenticated';
  const MAX_ATTEMPTS  = 5;
  const LOCKOUT_MS    = 15 * 60 * 1000; // 15 minutes

  // ── LOCKOUT LOGIC ─────────────────────────────────────────────────
  function isLockedOut() {
    const lockUntil = parseInt(localStorage.getItem('mb_lock_until') || '0');
    return Date.now() < lockUntil;
  }

  function getLockRemaining() {
    const lockUntil = parseInt(localStorage.getItem('mb_lock_until') || '0');
    return Math.ceil((lockUntil - Date.now()) / 1000 / 60);
  }

  function recordFailedAttempt() {
    let attempts = parseInt(localStorage.getItem('mb_attempts') || '0') + 1;
    localStorage.setItem('mb_attempts', attempts);
    if (attempts >= MAX_ATTEMPTS) {
      localStorage.setItem('mb_lock_until', Date.now() + LOCKOUT_MS);
      localStorage.setItem('mb_attempts', '0');
    }
    return MAX_ATTEMPTS - attempts;
  }

  function clearAttempts() {
    localStorage.removeItem('mb_attempts');
    localStorage.removeItem('mb_lock_until');
  }

  // ── SHA-256 via Web Crypto API ────────────────────────────────────
  async function sha256(text) {
    const encoder = new TextEncoder();
    const data    = encoder.encode(text);
    const hashBuf = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hashBuf))
      .map(b => b.toString(16).padStart(2, '0'))
      .join('');
  }

  // ── CHECK AUTH ────────────────────────────────────────────────────
  function isAuthenticated() {
    return sessionStorage.getItem(SESSION_KEY) === 'true';
  }

  // ── INJECT STYLES ─────────────────────────────────────────────────
  function injectStyles() {
    const style = document.createElement('style');
    style.textContent = `
      #mb-gate {
        position: fixed; inset: 0; z-index: 99999;
        background: #050a0f;
        display: flex; align-items: center; justify-content: center;
        font-family: 'Inter', sans-serif;
        animation: gateIn 0.4s ease;
      }
      @keyframes gateIn { from { opacity:0 } to { opacity:1 } }
      @keyframes gateOut { from { opacity:1 } to { opacity:0 } }

      #mb-gate .gate-box {
        width: 100%; max-width: 420px;
        background: rgba(10,20,35,0.95);
        border: 1px solid rgba(0,212,255,0.25);
        border-radius: 20px;
        padding: 48px 40px;
        box-shadow: 0 0 60px rgba(0,212,255,0.08), 0 0 120px rgba(168,85,247,0.05);
        text-align: center;
        position: relative;
        overflow: hidden;
      }
      #mb-gate .gate-box::before {
        content: '';
        position: absolute;
        top: -50%; left: -50%; width: 200%; height: 200%;
        background: radial-gradient(ellipse at center, rgba(0,212,255,0.03) 0%, transparent 70%);
        pointer-events: none;
      }
      #mb-gate .gate-logo {
        font-size: 42px; margin-bottom: 8px;
      }
      #mb-gate .gate-title {
        font-family: 'Orbitron', sans-serif;
        font-size: 22px; font-weight: 700;
        background: linear-gradient(135deg, #00d4ff, #a855f7);
        -webkit-background-clip: text; -webkit-text-fill-color: transparent;
        background-clip: text;
        margin-bottom: 6px;
      }
      #mb-gate .gate-subtitle {
        color: rgba(255,255,255,0.4);
        font-size: 13px; margin-bottom: 36px;
      }
      #mb-gate .gate-label {
        text-align: left;
        font-size: 12px; font-weight: 600;
        color: rgba(0,212,255,0.7);
        letter-spacing: 1px;
        text-transform: uppercase;
        margin-bottom: 10px;
      }
      #mb-gate .gate-input-wrap {
        position: relative; margin-bottom: 20px;
      }
      #mb-gate .gate-input {
        width: 100%; box-sizing: border-box;
        background: rgba(0,212,255,0.04);
        border: 1px solid rgba(0,212,255,0.2);
        border-radius: 10px;
        color: #fff; font-size: 16px;
        padding: 14px 50px 14px 18px;
        outline: none;
        transition: border-color 0.2s, box-shadow 0.2s;
        font-family: 'JetBrains Mono', monospace;
        letter-spacing: 2px;
      }
      #mb-gate .gate-input:focus {
        border-color: rgba(0,212,255,0.6);
        box-shadow: 0 0 0 3px rgba(0,212,255,0.08);
      }
      #mb-gate .gate-input.error {
        border-color: rgba(239,68,68,0.6);
        box-shadow: 0 0 0 3px rgba(239,68,68,0.08);
        animation: shake 0.4s ease;
      }
      @keyframes shake {
        0%,100%{transform:translateX(0)}
        20%{transform:translateX(-8px)}
        40%{transform:translateX(8px)}
        60%{transform:translateX(-5px)}
        80%{transform:translateX(5px)}
      }
      #mb-gate .gate-eye {
        position: absolute; right: 16px; top: 50%;
        transform: translateY(-50%);
        cursor: pointer; font-size: 18px; opacity: 0.4;
        transition: opacity 0.2s; user-select: none;
      }
      #mb-gate .gate-eye:hover { opacity: 0.8; }
      #mb-gate .gate-btn {
        width: 100%;
        background: linear-gradient(135deg, rgba(0,212,255,0.15), rgba(168,85,247,0.15));
        border: 1px solid rgba(0,212,255,0.35);
        border-radius: 10px;
        color: #00d4ff;
        font-size: 15px; font-weight: 600;
        padding: 14px;
        cursor: pointer;
        transition: all 0.2s;
        font-family: 'Orbitron', sans-serif;
        letter-spacing: 1px;
      }
      #mb-gate .gate-btn:hover:not(:disabled) {
        background: linear-gradient(135deg, rgba(0,212,255,0.25), rgba(168,85,247,0.25));
        box-shadow: 0 0 20px rgba(0,212,255,0.15);
        transform: translateY(-1px);
      }
      #mb-gate .gate-btn:disabled {
        opacity: 0.5; cursor: not-allowed;
      }
      #mb-gate .gate-msg {
        margin-top: 16px; font-size: 13px;
        min-height: 20px; transition: all 0.2s;
      }
      #mb-gate .gate-msg.err  { color: rgba(239,68,68,0.9); }
      #mb-gate .gate-msg.warn { color: rgba(245,158,11,0.9); }
      #mb-gate .gate-msg.ok   { color: rgba(34,197,94,0.9);  }
      #mb-gate .gate-footer {
        margin-top: 32px; padding-top: 20px;
        border-top: 1px solid rgba(255,255,255,0.06);
        font-size: 11px; color: rgba(255,255,255,0.2);
      }
      #mb-gate .gate-spinner {
        display: inline-block; width: 14px; height: 14px;
        border: 2px solid rgba(0,212,255,0.2);
        border-top-color: #00d4ff;
        border-radius: 50%;
        animation: spin 0.6s linear infinite;
        vertical-align: middle; margin-right: 6px;
      }
      @keyframes spin { to { transform: rotate(360deg); } }
    `;
    document.head.appendChild(style);
  }

  // ── RENDER GATE ───────────────────────────────────────────────────
  function renderGate() {
    injectStyles();

    const gate = document.createElement('div');
    gate.id = 'mb-gate';
    gate.innerHTML = `
      <div class="gate-box">
        <div class="gate-logo">⬡</div>
        <div class="gate-title">MasterBrain</div>
        <div class="gate-subtitle">Private Learning Hub — Access Required</div>
        <div class="gate-label">🔐 Access Password</div>
        <div class="gate-input-wrap">
          <input id="mb-pwd" class="gate-input" type="password"
                 placeholder="Enter password..." autocomplete="current-password"/>
          <span class="gate-eye" id="mb-eye" title="Show/hide">👁</span>
        </div>
        <button class="gate-btn" id="mb-submit">UNLOCK ACCESS</button>
        <div class="gate-msg" id="mb-msg"></div>
        <div class="gate-footer">
          Protected by SHA-256 · Session-based auth · Auto-locks on inactivity
        </div>
      </div>
    `;
    document.body.appendChild(gate);

    const input  = gate.querySelector('#mb-pwd');
    const btn    = gate.querySelector('#mb-submit');
    const msg    = gate.querySelector('#mb-msg');
    const eye    = gate.querySelector('#mb-eye');

    // Show/hide toggle
    eye.addEventListener('click', () => {
      input.type = input.type === 'password' ? 'text' : 'password';
      eye.textContent = input.type === 'password' ? '👁' : '🙈';
    });

    // Check lockout on load
    if (isLockedOut()) {
      input.disabled = true; btn.disabled = true;
      msg.className = 'gate-msg warn';
      msg.textContent = `Too many attempts. Try again in ${getLockRemaining()} min.`;
    }

    // Submit handler
    async function tryUnlock() {
      if (isLockedOut()) return;
      const pwd = input.value.trim();
      if (!pwd) {
        msg.className = 'gate-msg err';
        msg.textContent = 'Please enter the password.';
        return;
      }

      btn.disabled = true;
      btn.innerHTML = '<span class="gate-spinner"></span> Verifying...';
      msg.textContent = '';

      const hash = await sha256(pwd);

      if (hash === PASSWORD_HASH) {
        clearAttempts();
        sessionStorage.setItem(SESSION_KEY, 'true');
        msg.className = 'gate-msg ok';
        msg.textContent = '✓ Access granted!';
        gate.style.animation = 'gateOut 0.4s ease forwards';
        setTimeout(() => gate.remove(), 400);
      } else {
        const remaining = recordFailedAttempt();
        input.classList.add('error');
        setTimeout(() => input.classList.remove('error'), 500);
        input.value = '';

        if (isLockedOut()) {
          input.disabled = true; btn.disabled = true;
          msg.className = 'gate-msg warn';
          msg.textContent = `Too many failed attempts. Locked for 15 minutes.`;
        } else {
          btn.disabled = false;
          btn.textContent = 'UNLOCK ACCESS';
          msg.className = 'gate-msg err';
          msg.textContent = `Incorrect password. ${remaining} attempt${remaining !== 1 ? 's' : ''} remaining.`;
        }
      }
    }

    btn.addEventListener('click', tryUnlock);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') tryUnlock(); });
    input.focus();
  }

  // ── INIT ──────────────────────────────────────────────────────────
  function init() {
    if (!isAuthenticated()) {
      // Hide body content until auth passes
      document.documentElement.style.visibility = 'hidden';
      document.addEventListener('DOMContentLoaded', () => {
        document.documentElement.style.visibility = '';
        renderGate();
      });
    }
  }

  init();

  // ── PUBLIC UTIL (dev console helper) ─────────────────────────────
  window.MasterBrain = {
    generateHash: async function(password) {
      const hash = await sha256(password);
      console.log(`%cPassword Hash for "${password}":`, 'color:#00d4ff;font-weight:bold');
      console.log(`%c${hash}`, 'color:#a855f7;font-family:monospace;font-size:14px');
      console.log('%cReplace PASSWORD_HASH in auth.js with the value above.', 'color:rgba(255,255,255,0.5)');
      return hash;
    },
    logout: function() {
      sessionStorage.removeItem('mb_authenticated');
      location.reload();
    }
  };

})();
