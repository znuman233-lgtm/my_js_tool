document.getElementById("generate").addEventListener("click", function(){
  const text = document.getElementById("text").value;
  if(!text) return alert("Enter some text!");

  // Clear previous QR
  document.getElementById("qrContainer").innerHTML = "";

  // Generate QR using API
  const img = document.createElement("img");
  img.src = `https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(text)}&size=200x200`;
  document.getElementById("qrContainer").appendChild(img);
});