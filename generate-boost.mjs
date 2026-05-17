import { execFileSync } from 'node:child_process'
import { appendFileSync, writeFileSync } from 'node:fs'

const rows = 7
const cols = 53
const today = new Date('2026-05-17T12:00:00-07:00')
const start = new Date(today)
start.setDate(today.getDate() - (cols * rows - 1))
const letterMap = {
  N: ['10001', '11001', '10101', '10011', '10001', '10001', '10001'],
  I: ['11111', '00100', '00100', '00100', '00100', '00100', '11111'],
  J: ['11111', '00010', '00010', '00010', '10010', '10010', '01100'],
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
}
const ninjaCells = new Set()
;['N', 'I', 'N', 'J', 'A'].forEach((letter, index) => {
  const origin = 13 + index * 7
  letterMap[letter].forEach((line, row) => {
    ;[...line].forEach((value, offset) => {
      if (value === '1') ninjaCells.add(`${row}:${origin + offset}`)
    })
  })
})

function isoDate(date) {
  return date.toISOString().slice(0, 10)
}

function git(args, env = {}) {
  execFileSync('git', args, { stdio: 'pipe', env: { ...process.env, ...env } })
}

writeFileSync('README.md', '# ninja contribution boost\n\nExtra green fill for the profile contribution graph.\n')
git(['add', 'README.md'])
git(['commit', '-m', 'start ninja boost'], {
  GIT_AUTHOR_DATE: '2025-05-12T10:00:00-07:00',
  GIT_COMMITTER_DATE: '2025-05-12T10:00:00-07:00',
})

for (let col = 0; col < cols; col += 1) {
  for (let row = 0; row < rows; row += 1) {
    const date = new Date(start)
    date.setDate(start.getDate() + col * rows + row)
    if (date > today) continue
    const dateLabel = isoDate(date)
    const count = ninjaCells.has(`${row}:${col}`) ? 20 : 8
    for (let index = 1; index <= count; index += 1) {
      appendFileSync('boost-log.txt', `${dateLabel} ninja boost ${index}\n`)
      git(['add', 'boost-log.txt'])
      git(['commit', '-m', `ninja boost ${dateLabel} ${index}`], {
        GIT_AUTHOR_DATE: `${dateLabel}T14:${String(index).padStart(2, '0')}:00-07:00`,
        GIT_COMMITTER_DATE: `${dateLabel}T14:${String(index).padStart(2, '0')}:00-07:00`,
      })
    }
  }
}
