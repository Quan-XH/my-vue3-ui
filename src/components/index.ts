import Button from './Button'

// 组件列表
const components = [Button]

// 批量安装
const install = (app) => {
  components.forEach(component => {
    app.component(component.name, component)
  })
}

// 导出
export { Button, install }
export default { install }