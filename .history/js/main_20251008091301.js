function submitQuickOrder(e){
  e.preventDefault();
  const form = e.target;
  const name = form.name.value.trim();
  const pizza = form.pizza.value;
  alert(`Quick order received for ${name} — ${pizza}. Capo will confirm.`);
  form.reset();
  return false;
}

function submitOrder(e){
  e.preventDefault();
  const form = e.target;
  const name = form.name.value.trim();
  const phone = form.phone.value.trim();
  const address = form.address.value.trim();
  if(!name||!phone||!address){
    document.getElementById('orderResult').textContent = 'Please fill all required fields.';
    return false;
  }
  document.getElementById('orderResult').textContent = `Order placed. Rider dispatched to ${address}. ETA ~25min.`;
  form.reset();
  return false;
}

// Export minimal API for debug (in case loaded into console)
window.RPM = {submitQuickOrder, submitOrder};
