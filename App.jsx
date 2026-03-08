import { useState, useEffect, useRef } from 'react'
import { checkHealth, getConfig } from './api'
import './App.css'

function speakText(text, voice = null) {
  if (!text.trim()) return
  const utterance = new SpeechSynthesisUtterance(text.trim())
  if (voice) utterance.voice = voice
  utterance.rate = 0.95
  utterance.pitch = 1
  window.speechSynthesis.cancel()
  window.speechSynthesis.speak(utterance)
}

function App() {
  const [backendStatus, setBackendStatus] = useState('checking')
  const [config, setConfig] = useState(null)
  const [error, setError] = useState(null)
  const [text, setText] = useState('')
  const [voices, setVoices] = useState([])
  const [selectedVoice, setSelectedVoice] = useState(null)
  const [speaking, setSpeaking] = useState(false)
  const inputRef = useRef(null)

  useEffect(() => {
    let cancelled = false
    async function connect() {
      try {
        const [health, cfg] = await Promise.all([checkHealth(), getConfig()])
        if (cancelled) return
        setBackendStatus('connected')
        setConfig(cfg)
        setError(null)
      } catch (e) {
        if (cancelled) return
        setBackendStatus('error')
        setError(e.message)
        setConfig(null)
      }
    }
    connect()
    return () => { cancelled = true }
  }, [])

  useEffect(() => {
    const loadVoices = () => {
      const list = speechSynthesis.getVoices()
      if (list.length) {
        setVoices(list)
        setSelectedVoice(prev => prev ?? (list.find(v => v.lang.startsWith('en')) || list[0]))
      }
    }
    loadVoices()
    speechSynthesis.onvoiceschanged = loadVoices
    return () => { speechSynthesis.onvoiceschanged = null }
  }, [])

  useEffect(() => {
    const u = new SpeechSynthesisUtterance('')
    const onEnd = () => setSpeaking(false)
    u.onend = onEnd
    speechSynthesis.addEventListener('end', onEnd)
    return () => speechSynthesis.removeEventListener('end', onEnd)
  }, [])

  const handleSpeak = () => {
    if (!text.trim()) return
    setSpeaking(true)
    speakText(text, selectedVoice)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSpeak()
    }
  }

  return (
    <div className="app">
      <h1>Voice AI Appointment Agent</h1>
      <p>Welcome to the Voice AI Appointment Agent</p>

      <section className="voice-box">
        <label htmlFor="voice-input">Type and hear it spoken</label>
        <textarea
          id="voice-input"
          ref={inputRef}
          placeholder="Type something and press Enter or click Speak..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={3}
          disabled={speaking}
        />
        <div className="voice-actions">
          {voices.length > 1 && (
            <select
              value={selectedVoice?.name ?? ''}
              onChange={(e) => setSelectedVoice(voices.find(v => v.name === e.target.value) ?? voices[0])}
              aria-label="Voice"
            >
              {voices.map((v) => (
                <option key={v.name} value={v.name}>{v.name} ({v.lang})</option>
              ))}
            </select>
          )}
          <button type="button" onClick={handleSpeak} disabled={!text.trim() || speaking}>
            {speaking ? 'Speaking…' : 'Speak'}
          </button>
        </div>
      </section>

      <div className="backend-status" data-status={backendStatus}>
        {backendStatus === 'checking' && <p className="status checking">Connecting to backend…</p>}
        {backendStatus === 'connected' && (
          <>
            <p className="status connected">Backend connected</p>
            {config && (
              <ul className="config-list">
                <li>Voice enabled: {config.voiceEnabled ? 'Yes' : 'No'}</li>
                <li>Appointment API: {config.appointmentApiReady ? 'Ready' : 'Not ready'}</li>
              </ul>
            )}
          </>
        )}
        {backendStatus === 'error' && (
          <p className="status error">
            Backend unavailable. {error}
            <br />
            <span className="hint">Start the backend: cd backend then run uvicorn main:app --reload (with venv activated)</span>
          </p>
        )}
      </div>
    </div>
  )
}

export default App
