// 加减商品数量
const countBtns = document.querySelectorAll('.count-btn');
countBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const numSpan = btn.parentElement.querySelector('.count-num');
    let num = parseInt(numSpan.textContent);
    if (btn.textContent === '+') {
      num++;
    } else if (btn.textContent === '-' && num > 1) {
      num--;
    }
    numSpan.textContent = num;
    // 更新小计
    const price = parseFloat(btn.closest('.cart-item').querySelector('.item-price').textContent.replace('¥ ', ''));
    btn.closest('.cart-item').querySelector('.item-total').textContent = `¥ ${(price * num).toFixed(2)}`;
    // 更新总价
    updateTotal();
  });
});

// 更新总价
function updateTotal() {
  let total = 0;
  document.querySelectorAll('.cart-item').forEach(item => {
    if (item.querySelector('.item-check').checked) {
      total += parseFloat(item.querySelector('.item-total').textContent.replace('¥ ', ''));
    }
  });
  document.querySelector('.price-num').textContent = `¥ ${total.toFixed(2)}`;
}

// 全选功能
document.getElementById('select-all').addEventListener('change', (e) => {
  document.querySelectorAll('.item-check').forEach(check => check.checked = e.target.checked);
  updateTotal();
});