import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const root = path.dirname(fileURLToPath(import.meta.url))

function collectTags() {
  const postsDir = path.join(root, 'pages/posts')
  const tags = new Set()
  if (!fs.existsSync(postsDir))
    return []
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) {
        walk(full)
        continue
      }
      if (!entry.name.endsWith('.md'))
        continue
      const content = fs.readFileSync(full, 'utf8')
      const fm = content.match(/^---\r?\n([\s\S]*?)\r?\n---/)
      if (!fm)
        continue
      let inTags = false
      for (const line of fm[1].split(/\r?\n/)) {
        if (/^tags:/.test(line)) {
          inTags = true
          continue
        }
        if (inTags) {
          const item = line.match(/^\s*-\s+(.+?)\s*$/)
          if (item) {
            tags.add(item[1].replace(/^['"]|['"]$/g, ''))
          }
          else if (/^\S/.test(line)) {
            inTags = false
          }
        }
      }
    }
  }
  walk(postsDir)
  return [...tags]
}

function findPostCount(routes: string[]) {
  return routes.filter(route => /^\/posts\/[^/]+$/.test(route) && !/^\/posts\/\d+$/.test(route)).length
}

export default defineConfig({
  ssgOptions: {
    includedRoutes(routes: string[]) {
      const result = routes.filter(route => !route.includes(':') && !route.includes('*'))
      const pageSize = 10
      const totalPages = Math.max(1, Math.ceil(findPostCount(result) / pageSize))
      for (let i = 2; i <= totalPages; i++) {
        const route = `/posts/${i}`
        if (!result.includes(route))
          result.push(route)
      }
      for (const tag of collectTags()) {
        const route = `/tags/${tag}`
        if (!result.includes(route))
          result.push(route)
      }
      return [...new Set(result)]
    },
  },
})
