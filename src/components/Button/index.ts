import Button from './Button.vue'

// 支持 Vue 插件形式安装
Button.install = (app) => {
  app.component(Button.name, Button)
}

export default Button