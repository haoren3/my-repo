// eslint.config.ts
import { globalIgnores } from 'eslint/config'
import {
  defineConfigWithVueTs,
  vueTsConfigs
} from '@vue/eslint-config-typescript'
import pluginVue from 'eslint-plugin-vue'
import skipFormatting from '@vue/eslint-config-prettier/skip-formatting'
import prettierPlugin from 'eslint-plugin-prettier'
import globals from 'globals'
export default defineConfigWithVueTs(
  // ① 先忽略
  globalIgnores(['**/dist/**', '**/dist-ssr/**', '**/coverage/**']),

  // ② 基础推荐配置
  pluginVue.configs['flat/essential'],
  vueTsConfigs.recommended,
  // ③ 再关掉格式化冲突（只关格式化，不关 prettier 规则）
  skipFormatting,

  // ④ 最后放「我们自己要开的规则」
  {
    name: 'app/custom-rules',
    files: ['**/*.{ts,mts,tsx,vue}'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: {
        ...globals.browser // 👈 把 browser 全局加进来
      }
    },
    rules: {
      'prettier/prettier': [
        'warn',
        {
          singleQuote: true, // 单引号
          semi: false, // 无分号
          printWidth: 80, // 每行最多 80 字符
          trailingComma: 'none', // 对象/数组末尾不加逗号
          endOfLine: 'auto' // 换行符不限制（兼容 Windows/macOS）
        }
      ],
      'vue/multi-word-component-names': [
        'warn',
        {
          ignores: ['index'] // 忽略 index.vue
        }
      ],
      'vue/no-setup-props-destructure': ['off'], // 关闭 props 解构校验
      'no-undef': 'error', // 未定义变量报错（create-vue@3.6.3 默认关闭，这里手动开启）
      '@typescript-eslint/no-explicit-any': 'off', // 关闭显式 any（如 let a: any）的警告
      '@typescript-eslint/no-implied-any': 'off' // 关闭隐式 any（如函数参数未指定类型）的警告
    },
    plugins: {
      prettier: prettierPlugin
    }
  }
)
