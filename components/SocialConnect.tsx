'use client'

import { useState, useEffect } from 'react'

export default function SocialConnect() {
  const [github, setGithub] = useState<string | null>(null)
  const [twitter, setTwitter] = useState<string | null>(null)

  useEffect(() => {
    setGithub(localStorage.getItem('lumafi_github'))
    setTwitter(localStorage.getItem('lumafi_twitter'))
  }, [])

  const connectGithub = () => {
    const name = prompt('Enter your GitHub username')
    if (name) {
      localStorage.setItem('lumafi_github', name)
      setGithub(name)
    }
  }

  const connectTwitter = () => {
    const name = prompt('Enter your X (Twitter) username')
    if (name) {
      localStorage.setItem('lumafi_twitter', name)
      setTwitter(name)
    }
  }

  const disconnect = (type: 'github' | 'twitter') => {
    localStorage.removeItem(`lumafi_${type}`)
    if (type === 'github') setGithub(null)
    else setTwitter(null)
  }

  return (
    <div className="flex items-center gap-3 text-xs">
      {github ? (
        <div className="flex items-center gap-1 text-gray-400">
          <span>GitHub: {github}</span>
          <button onClick={() => disconnect('github')} className="text-red-400">×</button>
        </div>
      ) : (
        <button onClick={connectGithub} className="text-cyan-400 hover:underline">Connect GitHub</button>
      )}
      {twitter ? (
        <div className="flex items-center gap-1 text-gray-400">
          <span>X: @{twitter}</span>
          <button onClick={() => disconnect('twitter')} className="text-red-400">×</button>
        </div>
      ) : (
        <button onClick={connectTwitter} className="text-cyan-400 hover:underline">Connect X</button>
      )}
    </div>
  )
}
