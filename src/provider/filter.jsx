import data from "./data"

function pizzaFilter(text, filter) {
  let newPizza = (filter == 'all') ? data.pizza : data.pizza.filter(p => p.prop.includes(filter))
  newPizza = text ? newPizza.filter(p => p.name.toLowerCase().includes(text.toLowerCase())) : newPizza 
  return newPizza
}

export default pizzaFilter