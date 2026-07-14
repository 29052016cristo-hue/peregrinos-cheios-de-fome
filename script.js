const items = [
  {id:'frango', name:'Shawarma de Frango', desc:'Frango temperado, molho de alho, picles e salada fresca.', price:22, cat:'shawarmas', icon:'🌯'},
  {id:'carne', name:'Shawarma de Carne', desc:'Carne macia, tahine, cebola, tomate e especiarias da casa.', price:25, cat:'shawarmas', icon:'🥙'},
  {id:'falafel', name:'Shawarma de Falafel', desc:'Falafel crocante, homus, salada e molho especial.', price:21, cat:'shawarmas', icon:'🧆'},
  {id:'combo-frango', name:'Combo Peregrino', desc:'Shawarma de frango + batata rústica + bebida lata.', price:32, cat:'combos', icon:'🌯'},
  {id:'combo-carne', name:'Combo do Deserto', desc:'Shawarma de carne + batata rústica + bebida lata.', price:35, cat:'combos', icon:'🥙'},
  {id:'batata', name:'Batata Rústica', desc:'Porção crocante com páprica e molho de alho.', price:12, cat:'acompanhamentos', icon:'🍟'},
  {id:'homus', name:'Homus com Pão', desc:'Homus cremoso, azeite e pão sírio quentinho.', price:14, cat:'acompanhamentos', icon:'🫓'},
  {id:'refri', name:'Refrigerante Lata', desc:'Coca-Cola, Guaraná ou opções zero.', price:6, cat:'bebidas', icon:'🥤'},
  {id:'cha', name:'Chá Gelado', desc:'Chá preto, limão e um toque de hortelã.', price:8, cat:'bebidas', icon:'🧋'}
];
let cart=[]; const grid=document.querySelector('#menu-grid'); const money=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
function render(filter='todos'){grid.innerHTML=items.filter(x=>filter==='todos'||x.cat===filter).map(x=>`<article class="menu-card"><div class="food-art">${x.icon}</div><div class="menu-card-body"><h3>${x.name}</h3><p>${x.desc}</p><div class="card-bottom"><span class="price">${money(x.price)}</span><button class="add" data-id="${x.id}">Adicionar +</button></div></div></article>`).join('')}
function renderCart(){const box=document.querySelector('#cart-items'), count=cart.length, total=cart.reduce((s,x)=>s+x.price,0); document.querySelectorAll('#cart-count,#floating-count').forEach(x=>x.textContent=count); document.querySelector('#cart-total').textContent=money(total); document.querySelector('#checkout').disabled=!count; box.innerHTML=count?cart.map((x,i)=>`<div class="cart-row"><div><strong>${x.name}</strong><br><small>${money(x.price)}</small></div><button class="remove" data-index="${i}">Remover</button></div>`).join(''):'<p class="empty">Seu pedido está vazio.<br />Que tal começar por um shawarma?</p>'}
function toggleOrder(open=true){document.querySelector('.order').classList.toggle('open',open);document.querySelector('.overlay').classList.toggle('open',open)}
document.addEventListener('click',e=>{const add=e.target.closest('.add');if(add){cart.push(items.find(x=>x.id===add.dataset.id));renderCart();toggleOrder()}const remove=e.target.closest('.remove');if(remove){cart.splice(remove.dataset.index,1);renderCart()}if(e.target.closest('.bag,.floating-cart'))toggleOrder();if(e.target.closest('.close-order,.overlay'))toggleOrder(false);if(e.target.closest('#checkout'))alert('Este é um protótipo de demonstração. No site real, aqui o pedido seria enviado para o estabelecimento.')});
document.querySelectorAll('.filters button').forEach(b=>b.addEventListener('click',()=>{document.querySelector('.filters .active').classList.remove('active');b.classList.add('active');render(b.dataset.filter)}));render();renderCart();
