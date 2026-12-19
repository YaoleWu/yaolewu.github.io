const clock = document.querySelector('#clock')
const localTime = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Shanghai', hour: '2-digit', minute: '2-digit'
})
function showTime() {
  clock.textContent = localTime.format(new Date())
}
showTime()
setInterval(showTime, 15000)

const translate = document.querySelector('#translate')
function syncSection() {
  translate.hash = location.hash
}
syncSection()
window.addEventListener('hashchange', syncSection)

const copyButton = document.querySelector('#copy')
if (navigator.clipboard?.writeText) {
  copyButton.hidden = false
  const message = document.querySelector('#result')
  const handle = document.querySelector('#wechat')
  let timeout
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(handle.textContent)
      message.textContent = copyButton.dataset.success
    } catch {
      const range = document.createRange()
      range.selectNodeContents(handle)
      const selection = window.getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      message.textContent = copyButton.dataset.manual
    }
    clearTimeout(timeout)
    timeout = setTimeout(() => { message.textContent = '' }, 3500)
  })
}
