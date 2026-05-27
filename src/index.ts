import Plugin from '@jbrowse/core/Plugin'
import PluginManager from '@jbrowse/core/PluginManager'
import {
  type AbstractSessionModel,
  isAbstractMenuManager,
} from '@jbrowse/core/util'


export default class JBrowse5568ReproPlugin extends Plugin {
  name = '5568ReproPlugin'

  configure(pluginManager: PluginManager) {
    if (isAbstractMenuManager(pluginManager.rootModel)) {
      pluginManager.rootModel.appendToMenu('Add', {
        label: 'Widget',
        onClick: (session: AbstractSessionModel) => {
          const { assemblyManager } = session
          const assembly = assemblyManager.get('assemblyName')
          console.log(assembly)
        },
      })
    }
  }
}
