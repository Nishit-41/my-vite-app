import './styles.css'

const button = document.querySelector('#counter')
let count = 0

function render() {
  button.textContent = `Count: ${count}`
}

button.addEventListener('click', () => {
  count += 1
  render()
})

render()
