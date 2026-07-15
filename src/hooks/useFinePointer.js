import { useSyncExternalStore } from 'react'

const QUERY = '(hover: hover) and (pointer: fine)'

function subscribe(callback) {
  const mq = window.matchMedia(QUERY)
  mq.addEventListener('change', callback)
  return () => mq.removeEventListener('change', callback)
}

function getSnapshot() {
  return window.matchMedia(QUERY).matches
}

/**
 * True only for devices with a precise pointer that supports hover
 * (mouse / trackpad). Used to keep cursor-follow and tilt effects off
 * touch devices, where they'd never trigger anyway but could otherwise
 * leave stray listeners attached.
 */
export default function useFinePointer() {
  return useSyncExternalStore(subscribe, getSnapshot, () => false)
}
