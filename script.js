let string = "";
let baris = 0;
let sebelumnya = [1];

while (baris < 5) {
  // membuat jarak
  let jarak = 5;

  while (jarak >= baris) {
    string = string + " ";
    jarak--;
  }
  
  // menampilkan angka
  let kolom = 0;
  while (kolom < sebelumnya.length) {
    string += sebelumnya[kolom] + " ";
    kolom++;
  }
  
  string += "\n";

  let berikutnya = [1];
  let index = 0;

  while (index < sebelumnya.length - 1) {
    berikutnya.push(sebelumnya[index] + sebelumnya[index + 1]);
    index++;
  }

  berikutnya.push(1);
  sebelumnya = berikutnya;

  baris++;
}
console.log(string);
