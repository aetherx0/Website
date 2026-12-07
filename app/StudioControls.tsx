'use client'

import { useEffect } from 'react'

function initStudio() {
  const figure = document.querySelector<HTMLElement>('.specimen')
  const rotor = figure?.querySelector('img')
  const sound = document.querySelector<HTMLButtonElement>('.sound')
  if (!figure || !rotor || !sound) return
  const events = new AbortController()
  const options = { signal: events.signal }
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const resetTilt = () => {
    rotor.style.removeProperty('--rx')
    rotor.style.removeProperty('--ry')
  }
  figure.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse' || motion.matches) return
    const box = figure.getBoundingClientRect()
    rotor.style.setProperty('--rx', (0.5 - (event.clientY - box.top) / box.height) * 8 + 'deg')
    rotor.style.setProperty('--ry', ((event.clientX - box.left) / box.width - 0.5) * 12 + 'deg')
  }, options)
  figure.addEventListener('pointerleave', resetTilt, options)
  for (const button of Array.from(figure.querySelectorAll('[data-mode]'))) {
    button.addEventListener('click', () => {
      const mode = button.getAttribute('data-mode')
      rotor.src = '/rotor-' + mode + '.svg'
      rotor.alt = (mode === 'mesh' ? 'Wireframe' : 'Shaded') + ' view of a swept-blade fan rotor'
      for (const item of Array.from(figure.querySelectorAll('[data-mode]'))) {
        item.setAttribute('aria-pressed', String(item === button))
      }
    }, options)
  }
  const audio = new Audio()
  audio.preload = 'none'
  audio.loop = true
  audio.volume = 0.35
  sound.addEventListener('click', async () => {
    try {
      if (audio.paused) {
        if (!audio.src) audio.src = '/audio/ambient-loop.wav'
        await audio.play()
      } else audio.pause()
      sound.setAttribute('aria-pressed', String(!audio.paused))
      sound.textContent = audio.paused ? 'Sound off' : 'Sound on'
    } catch {
      sound.textContent = 'Audio unavailable'
    }
  }, options)
  return () => { events.abort(); audio.pause() }
}

export default function StudioControls() {
  useEffect(initStudio, [])
  return null
}
