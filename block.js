const gridContainer = document.querySelector('#grid-container')
const addBtn = document.querySelector('.add-btn')
const controller = document.querySelector('.controller')


// creation of blocks
addBtn.addEventListener('click', () => {
  addingNewBlock()
  addingRemoveButton()
})

function addingNewBlock() {
  const allBlocks = document.querySelectorAll('.block')
  if (allBlocks.length == 12) {
    controller.removeChild(addBtn)
  } else if (allBlocks.length < 12) {
      let block = document.createElement('div')
      block.classList.add('block')
      gridContainer.appendChild(block)
      countingBlocks()
  }
}

function countingBlocks() {
  const allBlocks = document.querySelectorAll('.block')
  allBlocks.forEach((block, index) => {
    block.textContent = index + 1
  })
}


// checking count and adding remove button
function addingRemoveButton() {
  const allBlocks = document.querySelectorAll('.block')
  if (allBlocks.length == 1) {
    console.log('time for remove button')
    const removeBtn = document.createElement('button')
    removeBtn.textContent = 'remove'
    removeBtn.classList.add('remove-btn')
    removeBtn.addEventListener('click', removingBlocks)    
    controller.insertBefore(removeBtn, addBtn)

  }
}

// removing created blocks
function removingBlocks(e) {
  gridContainer.removeChild(gridContainer.lastChild)
  const allBlocks = document.querySelectorAll('.block')
  if (allBlocks.length == 0) {
    // removing remove button
    controller.removeChild(e.target)
  }

  if (controller.contains(addBtn) == false) {
    controller.appendChild(addBtn)
  }

}

