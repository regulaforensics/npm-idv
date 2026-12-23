import { registerRootComponent } from 'expo'
import { WebView } from '@expo/dom-webview'
import React from 'react'
import { Directory, File, Paths } from 'expo-file-system'
import { main } from './src/main'

var webViewRef: any
const onclicks: any = {}
const onMessage = (json: any) => {
  const event = JSON.parse(json.nativeEvent.data)
  if (event.id === "ready") main()
  if (event.id === "onclick") {
    onclicks[event.value]()
  }
}

const document = {
  getElementById(id: string): any {
    return new Proxy({}, {
      set(_, prop: string, value) {
        if (prop == "onclick") {
          onclicks[id] = value
          webViewRef.injectJavaScript(`
            document.getElementById("${id}").onclick = () => {
              window.ReactNativeWebView.postMessage(JSON.stringify({ id: "onclick", value: "${id}" }));
            }; true
          `)
        } else
          webViewRef.injectJavaScript(`document.getElementById("${id}").${prop} = ${parseValue(value)}; true`)
        return true
      },
      get(_, prop: string) {
        if (prop === "style") return new Proxy({}, {
          set(_, styleProp: string, value) {
            webViewRef.injectJavaScript(`document.getElementById("${id}").style.${styleProp} = ${parseValue(value)}; true`)
            return true
          }
        })
        if (prop === "insertAdjacentHTML") return (position: string, html: string) => {
          webViewRef.injectJavaScript(`document.getElementById("${id}").insertAdjacentHTML('${position}', \`${html}\`); true`)
          return true
        }
        return undefined
      }
    }
    )
  }
}

function parseValue(value: any) {
  const json = JSON.stringify(value)
  return typeof value === 'string' ? `(window.webImages[${json}] ?? ${json})` : json
}

async function loadWebUI() {
  const webRoot = new Directory(Paths.bundle, 'web')
  const webImages: Record<string, string> = {}
  const [styles, content] = await Promise.all(['src/main.css', 'src/main.html'].map(path => new File(webRoot, path).text()))

  for (const file of new Directory(webRoot, 'images').list()) {
    if (!(file instanceof File)) continue
    const extension = file.extension.slice(1).toLowerCase()
    const type = ({ jpg: 'jpeg', svg: 'svg+xml' } as Record<string, string>)[extension] ?? extension
    webImages['images/' + file.name] = `data:image/${type};base64,${await file.base64()}`
  }

  const html = content.replace(/src="([^"]+)"/g, (match, path) => webImages[path] ? `src="${webImages[path]}"` : match)
  return `<meta name="viewport" content="initial-scale=1, user-scalable=no, viewport-fit=cover">
<style>${styles}</style>
<div id="content" style="height: 100%">${html}</div>
<script>
  window.webImages = ${JSON.stringify(webImages)};
  requestAnimationFrame(() => requestAnimationFrame(() => {
    window.ReactNativeWebView.postMessage(JSON.stringify({ id: "ready" }))
  }))
</script>`
}

(globalThis as any).document = document;
registerRootComponent(() => {
  const [html, setHtml] = React.useState('')
  React.useEffect(() => { loadWebUI().then(setHtml).catch(console.error) }, [])
  return html ? <WebView
    ref={ref => { webViewRef = ref }}
    onMessage={onMessage}
    source={{ uri: 'data:text/html;charset=utf-8,' + encodeURIComponent(html) }}
    scrollEnabled={false}
  /> : null
})
