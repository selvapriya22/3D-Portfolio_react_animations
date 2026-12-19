import { useSyncExternalStore } from 'react'

let selectedSkill = null
const listeners = new Set()

function notify() {
  listeners.forEach((listener) => listener())
}

function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function getSnapshot() {
  return selectedSkill
}

function getServerSnapshot() {
  return null
}

export function setSelectedSkill(skill) {
  selectedSkill = skill
  notify()
}

export function clearSelectedSkill() {
  if (selectedSkill === null) return
  selectedSkill = null
  notify()
}

export function useSelectedSkill() {
  const skill = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  return {
    selectedSkill: skill,
    selectSkill: setSelectedSkill,
    clearSkill: clearSelectedSkill,
  }
}
