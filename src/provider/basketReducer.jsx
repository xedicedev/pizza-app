function basketReducer(basket, action) {
  const {type, payload} = action
  let result = []
  if (type === 'del') result = delFromBasket(basket, payload.i) 
  if (type === 'add') result = addToBasket(basket, payload.id, payload.olcu, payload.eded) 
  if (type === 'edit') result = editItemInBasket(basket, payload.i, payload.quant) 

  localStorage.setItem('basket', JSON.stringify(result))
  return result
}

function delFromBasket(basket, ind) {
  return basket.filter((_, i) => i != ind )
}

function addToBasket(basket, id, size, quant) {
  let ind = basket.findIndex( item => item.id == id && item.size == size )
  if (ind == -1) return [...basket, {id, size, quant}]
  else return editItemInBasket(basket, ind, quant)
}

function editItemInBasket(basket, ind, quant) {
  if(quant){
    let clone = [...basket]
    clone[ind].quant = quant
    return clone
  } else return delFromBasket(basket, ind)
}

export default basketReducer