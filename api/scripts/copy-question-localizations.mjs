// 将公式内自然语言字典随 API 构建产物发布，源代码与运行包使用同一份审校资源。
import { copyFileSync, mkdirSync } from 'node:fs'

const outputDirectory = new URL('../dist/resources/diagnostic-localizations/', import.meta.url)
mkdirSync(outputDirectory, { recursive: true })
copyFileSync(
  new URL('../resources/diagnostic-localizations/math-text.json', import.meta.url),
  new URL('math-text.json', outputDirectory),
)
