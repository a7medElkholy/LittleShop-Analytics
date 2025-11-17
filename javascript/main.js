// Populate 50 rows sample
  const tbody = document.querySelector("#data-table tbody");
  for(let r=1; r<=50; r++){
    const tr = document.createElement("tr");

    const sku = document.createElement("td"); sku.textContent = "SKU-" + String(1000 + r);
    const name = document.createElement("td"); name.textContent = "منتج " + r;
    const color = document.createElement("td"); color.textContent = ["أزرق","أحمر","أصفر","أخضر","رمادي"][r%5];
    const size = document.createElement("td"); size.textContent = ["S","M","L","XL","2T"][r%5];
    const qty = document.createElement("td"); qty.textContent = Math.floor(Math.random()*60) + 1;
    const price = document.createElement("td"); price.textContent = (Math.floor(Math.random()*200)+20) + " LE";
    const note = document.createElement("td"); note.textContent = (r%7===0) ? "Low stock" : "";

    tr.append(sku,name,color,size,qty,price,note);
    tbody.appendChild(tr);
  }

  // Optional: download current HTML page (simple)
  function downloadHTML(){
    const html = "<!doctype html>\n" + document.documentElement.outerHTML;
    const blob = new Blob([html], {type: "text/html;charset=utf-8"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sales_layout.html";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }