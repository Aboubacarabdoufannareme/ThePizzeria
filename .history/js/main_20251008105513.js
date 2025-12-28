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

// Gallery hover-zoom: set transform-origin based on cursor position
function enableGalleryHoverZoom(){
  const items = document.querySelectorAll('.gallery-item img');
  items.forEach(img => {
    img.addEventListener('mousemove', (e) => {
      const rect = img.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      img.style.transformOrigin = `${x}% ${y}%`;
      img.classList.add('zoom');
    });
    img.addEventListener('mouseleave', () => {
      img.classList.remove('zoom');
      img.style.transformOrigin = '';
    });
  });
}

// Initialize when DOM is ready
if(document.readyState === 'loading'){
  document.addEventListener('DOMContentLoaded', enableGalleryHoverZoom);
} else {
  enableGalleryHoverZoom();
}
