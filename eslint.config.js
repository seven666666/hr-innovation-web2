import js from '@eslint/js';
import globals from 'globals';
import pluginVue from 'eslint-plugin-vue';
import tseslint from 'typescript-eslint';

/**
 * 华荣创新成果展示平台 V2 · ESLint 扁平配置
 * 口径：以「能拦住真问题、不制造格式噪音」为原则，只做轻量定制。
 * 详细规范见 readme/前端规范.md
 */
export default [
  // ---------- 忽略项 ----------
  {
    ignores: ['dist/**', 'node_modules/**', '.screenshots/**', 'readme/**', 'vite.config.js', 'vite.config.d.ts'],
  },
  // ---------- 基础规则 ----------
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...pluginVue.configs['flat/essential'],
  // ---------- 运行环境与解析器 ----------
  {
    files: ['**/*.{js,mjs,ts,vue}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.browser, ...globals.node },
    },
  },
  {
    files: ['**/*.vue'],
    languageOptions: {
      parserOptions: {
        parser: tseslint.parser,
        extraFileExtensions: ['.vue'],
      },
    },
  },
  // ---------- 项目定制规则 ----------
  {
    rules: {
      // 通用
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      'no-debugger': 'error',
      'no-alert': 'warn',
      'no-var': 'error',
      'prefer-const': 'warn',
      eqeqeq: ['warn', 'smart'],
      // TypeScript
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
      '@typescript-eslint/no-explicit-any': 'error',
      // 项目内大量使用「三元/短路」写法做开关切换，放行
      '@typescript-eslint/no-unused-expressions': ['error', { allowShortCircuit: true, allowTernary: true }],
      // vite-env.d.ts 的 Vue 垫片声明固定为 {}，不做约束
      '@typescript-eslint/no-empty-object-type': 'off',
      // Vue：原型阶段允许单文件组件名单词命名、纯展示组件不强制默认值
      'vue/multi-word-component-names': 'off',
      'vue/require-default-prop': 'off',
      'vue/no-v-html': 'error',
      'vue/attributes-order': 'off',
      'vue/component-api-style': ['warn', ['script-setup']],
      'vue/block-order': ['warn', { order: ['template', 'script', 'style'] }],
    },
  },
];
